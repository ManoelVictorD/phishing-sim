// Modo empresa — relatório de acertos por funcionário, 100% local.
//
// O que é: a empresa cadastra funcionários (só o primeiro nome ou apelido —
// nenhum dado pessoal além do necessário para identificar a linha do
// relatório), cada um joga uma partida no mesmo aparelho e o relatório
// agrega precisão por funcionário, por canal e por categoria, com exportação
// em CSV e JSON. Nada sai do aparelho: sem servidor, sem conta, sem envio.
//
// Privacidade (LGPD, minimização — B7 adaptado ao jogo local): o nome é o
// único dado identificável e é fornecido pela própria empresa, no próprio
// aparelho; nada é transmitido. O relatório pode ser apagado a qualquer
// momento. Nomes são validados (1–40 caracteres, sem controle) e o relatório
// nunca inclui o conteúdo das mensagens — só os agregados.

import { z } from 'zod';
import type { Category, Channel } from './types';

export const COMPANY_KEY = 'phishing-sim:company:v1';

export const employeeSchema = z.object({
  id: z.string().min(1).max(40),
  name: z.string().min(1).max(40),
});

const statsSchema = z
  .object({
    correct: z.number().int().min(0).max(1_000_000_000),
    total: z.number().int().min(0).max(1_000_000_000),
  })
  .refine((s) => s.correct <= s.total);

export const employeeResultSchema = z.object({
  employeeId: z.string().min(1).max(40),
  score: z.number().int().min(0).max(1_000_000_000),
  correct: z.number().int().min(0).max(1_000_000_000),
  answered: z.number().int().min(0).max(1_000_000_000),
  bestCombo: z.number().int().min(0).max(1_000_000_000),
  byChannel: z.object({
    whatsapp: statsSchema,
    sms: statsSchema,
    email: statsSchema,
  }),
  byCategory: z.partialRecord(
    z.enum([
      'urgencia', 'premio', 'entrega', 'banco', 'boleto', 'suporte',
      'emprego', 'beneficio', 'familiar', 'servico', 'legitimo',
    ]),
    statsSchema,
  ),
  playedAt: z.string().min(1).max(40),
}).refine((r) => r.correct <= r.answered);

export const companyDataSchema = z.object({
  version: z.literal(1),
  employees: z.array(employeeSchema).max(200),
  results: z.array(employeeResultSchema).max(1000),
});

export type Employee = z.infer<typeof employeeSchema>;
export type EmployeeResult = z.infer<typeof employeeResultSchema>;
export type CompanyData = z.infer<typeof companyDataSchema>;

export function emptyCompanyData(): CompanyData {
  return { version: 1, employees: [], results: [] };
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function loadCompanyData(storage: StorageLike): CompanyData {
  try {
    const raw = storage.getItem(COMPANY_KEY);
    if (!raw) return emptyCompanyData();
    const parsed: unknown = JSON.parse(raw);
    const result = companyDataSchema.safeParse(parsed);
    return result.success ? result.data : emptyCompanyData();
  } catch {
    return emptyCompanyData();
  }
}

export function saveCompanyData(storage: StorageLike, data: CompanyData): void {
  try {
    storage.setItem(COMPANY_KEY, JSON.stringify(data));
  } catch {
    // Armazenamento indisponível: o relatório desta sessão se perde, o jogo não.
  }
}

/** Nome válido para funcionário: 1–40 caracteres visíveis, sem controle. */
export function isValidEmployeeName(name: string): boolean {
  const trimmed = name.trim();
  if (trimmed.length < 1 || trimmed.length > 40) return false;
  // Sem caracteres de controle (fail-closed: nada invisível no relatório).
  // eslint-disable-next-line no-control-regex
  return !/[\u0000-\u001F\u007F]/.test(trimmed);
}

export function addEmployee(data: CompanyData, name: string): CompanyData {
  if (!isValidEmployeeName(name)) return data;
  if (data.employees.length >= 200) return data;
  const id = `emp-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
  return {
    ...data,
    employees: [...data.employees, { id, name: name.trim() }],
  };
}

export function removeEmployee(data: CompanyData, employeeId: string): CompanyData {
  return {
    ...data,
    employees: data.employees.filter((e) => e.id !== employeeId),
    results: data.results.filter((r) => r.employeeId !== employeeId),
  };
}

export interface EmployeeReport {
  employee: Employee;
  games: number;
  bestScore: number;
  accuracy: number | null;
  byChannel: Record<Channel, number | null>;
  weakestCategory: Category | null;
}

export function buildReport(data: CompanyData): EmployeeReport[] {
  return data.employees.map((employee) => {
    const results = data.results.filter((r) => r.employeeId === employee.id);
    const totalCorrect = results.reduce((s, r) => s + r.correct, 0);
    const totalAnswered = results.reduce((s, r) => s + r.answered, 0);
    const byChannel: Record<Channel, number | null> = {
      whatsapp: null,
      sms: null,
      email: null,
    };
    (Object.keys(byChannel) as Channel[]).forEach((channel) => {
      const c = results.reduce((s, r) => s + r.byChannel[channel].correct, 0);
      const t = results.reduce((s, r) => s + r.byChannel[channel].total, 0);
      byChannel[channel] = t > 0 ? c / t : null;
    });
    // Categoria mais fraca: menor precisão, com no mínimo 2 respostas.
    const catStats = new Map<string, { correct: number; total: number }>();
    for (const r of results) {
      for (const [cat, s] of Object.entries(r.byCategory)) {
        const cur = catStats.get(cat) ?? { correct: 0, total: 0 };
        cur.correct += s.correct;
        cur.total += s.total;
        catStats.set(cat, cur);
      }
    }
    let weakestCategory: Category | null = null;
    let weakestRate = 2;
    for (const [cat, s] of catStats) {
      if (s.total < 2) continue;
      const rate = s.correct / s.total;
      if (rate < weakestRate) {
        weakestRate = rate;
        weakestCategory = cat as Category;
      }
    }
    return {
      employee,
      games: results.length,
      bestScore: results.reduce((m, r) => Math.max(m, r.score), 0),
      accuracy: totalAnswered > 0 ? totalCorrect / totalAnswered : null,
      byChannel,
      weakestCategory,
    };
  });
}

function csvCell(value: string | number | null): string {
  if (value === null) return '';
  let text = String(value);
  // Injeção de fórmula em CSV (OWASP — CSV Injection): uma célula que começa
  // com `=`, `+`, `-`, `@`, tab ou carriage return vira fórmula quando o CSV
  // é aberto no Excel/LibreOffice — e o nome do funcionário é entrada do
  // usuário. Neutralizar com apóstrofo inicial (o Excel exibe o texto
  // literal e não executa a fórmula). Aplicar ANTES de citar com aspas.
  if (/^[=+\-@|\t\r]/.test(text.trimStart())) text = `'${text}`;
  return /[;"\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Exporta o relatório em CSV (separador `;`, padrão brasileiro). */
export function reportToCsv(report: EmployeeReport[]): string {
  const header = [
    'Funcionario',
    'Partidas',
    'Melhor pontuacao',
    'Precisao (%)',
    'WhatsApp (%)',
    'SMS (%)',
    'E-mail (%)',
    'Categoria mais fraca',
  ].join(';');
  const pct = (v: number | null): string =>
    v === null ? '' : (v * 100).toFixed(0);
  const lines = report.map((r) =>
    [
      csvCell(r.employee.name),
      r.games,
      r.bestScore,
      pct(r.accuracy),
      pct(r.byChannel.whatsapp),
      pct(r.byChannel.sms),
      pct(r.byChannel.email),
      csvCell(r.weakestCategory ?? ''),
    ].join(';'),
  );
  return [header, ...lines].join('\n');
}

/** Exporta o relatório em JSON (para importar em planilha ou BI). */
export function reportToJson(report: EmployeeReport[]): string {
  return JSON.stringify(report, null, 2);
}
