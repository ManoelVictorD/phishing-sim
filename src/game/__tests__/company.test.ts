import { describe, expect, it } from 'vitest';
import {
  addEmployee,
  buildReport,
  emptyCompanyData,
  isValidEmployeeName,
  loadCompanyData,
  removeEmployee,
  reportToCsv,
  reportToJson,
  saveCompanyData,
} from '../company';
import type { EmployeeResult, StorageLike } from '../company';

function memoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    removeItem: (k) => {
      store.delete(k);
    },
  };
}

function fakeResult(employeeId: string, overrides: Partial<EmployeeResult> = {}): EmployeeResult {
  return {
    employeeId,
    score: 800,
    correct: 8,
    answered: 10,
    bestCombo: 3,
    byChannel: {
      whatsapp: { correct: 3, total: 4 },
      sms: { correct: 3, total: 3 },
      email: { correct: 2, total: 3 },
    },
    byCategory: {
      urgencia: { correct: 2, total: 3 },
      boleto: { correct: 0, total: 2 },
    },
    playedAt: '2026-12-07T10:00:00.000Z',
    ...overrides,
  };
}

describe('company — nomes de funcionário (validação A9)', () => {
  it('nome válido: 1–40 caracteres visíveis', () => {
    expect(isValidEmployeeName('Maria')).toBe(true);
    expect(isValidEmployeeName('João Pedro')).toBe(true);
    expect(isValidEmployeeName('  Ana  ')).toBe(true);
    expect(isValidEmployeeName('')).toBe(false);
    expect(isValidEmployeeName('   ')).toBe(false);
    expect(isValidEmployeeName('x'.repeat(41))).toBe(false);
    expect(isValidEmployeeName('x'.repeat(40))).toBe(true);
    expect(isValidEmployeeName('Maria\u0007')).toBe(false); // caractere de controle
  });

  it('addEmployee ignora nome inválido e corta espaços', () => {
    const d0 = emptyCompanyData();
    expect(addEmployee(d0, '').employees).toHaveLength(0);
    const d1 = addEmployee(d0, '  Carlos  ');
    expect(d1.employees).toHaveLength(1);
    expect(d1.employees[0].name).toBe('Carlos');
  });

  it('removeEmployee remove o funcionário E os resultados dele', () => {
    let d = addEmployee(emptyCompanyData(), 'Ana');
    const id = d.employees[0].id;
    d = { ...d, results: [fakeResult(id)] };
    const d2 = removeEmployee(d, id);
    expect(d2.employees).toHaveLength(0);
    expect(d2.results).toHaveLength(0);
  });
});

describe('company — leitura fail-closed (A10)', () => {
  it('sem dado, corrompido ou versão errada vira dado vazio', () => {
    expect(loadCompanyData(memoryStorage())).toEqual(emptyCompanyData());
    expect(
      loadCompanyData(memoryStorage({ 'phishing-sim:company:v1': 'lixo' })),
    ).toEqual(emptyCompanyData());
    expect(
      loadCompanyData(
        memoryStorage({ 'phishing-sim:company:v1': JSON.stringify({ version: 2 }) }),
      ),
    ).toEqual(emptyCompanyData());
  });

  it('save/load round-trip preserva funcionários e resultados', () => {
    const storage = memoryStorage();
    let d = addEmployee(emptyCompanyData(), 'Beatriz');
    d = { ...d, results: [fakeResult(d.employees[0].id)] };
    saveCompanyData(storage, d);
    expect(loadCompanyData(storage)).toEqual(d);
  });
});

describe('company — relatório', () => {
  it('buildReport agrega precisão, melhor pontuação e categoria mais fraca', () => {
    let d = addEmployee(emptyCompanyData(), 'Diego');
    const id = d.employees[0].id;
    d = {
      ...d,
      results: [
        fakeResult(id),
        fakeResult(id, {
          score: 500,
          correct: 5,
          answered: 10,
          byChannel: {
            whatsapp: { correct: 1, total: 4 },
            sms: { correct: 2, total: 3 },
            email: { correct: 2, total: 3 },
          },
          byCategory: { urgencia: { correct: 1, total: 2 }, boleto: { correct: 1, total: 2 } },
        }),
      ],
    };
    const report = buildReport(d);
    expect(report).toHaveLength(1);
    const row = report[0];
    expect(row.games).toBe(2);
    expect(row.bestScore).toBe(800);
    expect(row.accuracy).toBeCloseTo(0.65);
    expect(row.byChannel.whatsapp).toBeCloseTo(0.5);
    expect(row.weakestCategory).toBe('boleto');
  });

  it('funcionário sem partida tem precisão null', () => {
    const d = addEmployee(emptyCompanyData(), 'Elena');
    const [row] = buildReport(d);
    expect(row.games).toBe(0);
    expect(row.accuracy).toBeNull();
    expect(row.bestScore).toBe(0);
  });

  it('reportToCsv: cabeçalho em pt-BR, separador ; e escape de ponto-e-vírgula no nome', () => {
    const d = addEmployee(emptyCompanyData(), 'Felipe; Jr');
    const id = d.employees[0].id;
    const report = buildReport({ ...d, results: [fakeResult(id)] });
    const csv = reportToCsv(report);
    const lines = csv.split('\n');
    expect(lines[0]).toContain('Funcionario;Partidas;Melhor pontuacao;Precisao (%)');
    expect(lines[1]).toContain('"Felipe; Jr"');
    expect(lines[1]).toContain('80');
  });

  it('reportToJson devolve JSON válido com o relatório', () => {
    const d = addEmployee(emptyCompanyData(), 'Gustavo');
    const report = buildReport(d);
    const parsed = JSON.parse(reportToJson(report)) as unknown;
    expect(Array.isArray(parsed)).toBe(true);
    expect((parsed as Array<{ employee: { name: string } }>)[0].employee.name).toBe('Gustavo');
  });
});
