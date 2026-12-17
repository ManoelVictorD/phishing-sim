// Recordes locais — 100% no aparelho (localStorage), sem conta, sem servidor.
//
// Fail-closed (A10): o payload do localStorage é validado com Zod em toda
// leitura. Dado ausente, corrompido ou de versão desconhecida vira o recorde
// zerado — o jogo nunca quebra por dado ruim. Nenhum dado pessoal é guardado:
// só números agregados (pontos, acertos, partidas, precisão por canal).

import { z } from 'zod';
import type { Channel } from './types';

export const RECORDS_KEY = 'phishing-sim:records:v1';

const channelStatsSchema = z
  .object({
    correct: z.number().int().min(0).max(1_000_000_000),
    total: z.number().int().min(0).max(1_000_000_000),
  })
  .refine((s) => s.correct <= s.total);

export const recordsSchema = z.object({
  version: z.literal(1),
  bestScore: z.number().int().min(0).max(1_000_000_000),
  bestCombo: z.number().int().min(0).max(1_000_000_000),
  gamesPlayed: z.number().int().min(0).max(1_000_000_000),
  totalCorrect: z.number().int().min(0).max(1_000_000_000),
  totalAnswered: z.number().int().min(0).max(1_000_000_000),
  totalXp: z.number().int().min(0).max(1_000_000_000),
  /** Últimas 10 partidas: precisão por partida (0–1), para o gráfico. */
  recentAccuracy: z.array(z.number().min(0).max(1)).max(10),
  byChannel: z.object({
    whatsapp: channelStatsSchema,
    sms: channelStatsSchema,
    email: channelStatsSchema,
  }),
}).refine((r) => r.totalCorrect <= r.totalAnswered);

export type Records = z.infer<typeof recordsSchema>;

export function emptyRecords(): Records {
  return {
    version: 1,
    bestScore: 0,
    bestCombo: 0,
    gamesPlayed: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    totalXp: 0,
    recentAccuracy: [],
    byChannel: {
      whatsapp: { correct: 0, total: 0 },
      sms: { correct: 0, total: 0 },
      email: { correct: 0, total: 0 },
    },
  };
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function loadRecords(storage: StorageLike): Records {
  try {
    const raw = storage.getItem(RECORDS_KEY);
    if (!raw) return emptyRecords();
    const parsed: unknown = JSON.parse(raw);
    const result = recordsSchema.safeParse(parsed);
    return result.success ? result.data : emptyRecords();
  } catch {
    return emptyRecords();
  }
}

/** Há recorde gravado mas inválido? A UI mostra erro com recuperação
 * em vez de fingir que nunca houve partida (A95). */
export function recordsCorrompidos(storage: StorageLike): boolean {
  try {
    const raw = storage.getItem(RECORDS_KEY);
    if (!raw) return false;
    return !recordsSchema.safeParse(JSON.parse(raw)).success;
  } catch {
    return true;
  }
}

export function saveRecords(storage: StorageLike, records: Records): void {
  try {
    storage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Armazenamento cheio ou indisponível (modo privado): o jogo continua;
    // só não persiste o recorde desta vez. Nunca quebrar por isso.
  }
}

export interface GameSummary {
  score: number;
  bestCombo: number;
  correct: number;
  answered: number;
  byChannel: Record<Channel, { correct: number; total: number }>;
}

/** Aplica o resumo de uma partida aos recordes e devolve os recordes novos. */
export function applyGameResult(records: Records, summary: GameSummary): Records {
  const byChannel: Records['byChannel'] = {
    whatsapp: {
      correct: records.byChannel.whatsapp.correct + summary.byChannel.whatsapp.correct,
      total: records.byChannel.whatsapp.total + summary.byChannel.whatsapp.total,
    },
    sms: {
      correct: records.byChannel.sms.correct + summary.byChannel.sms.correct,
      total: records.byChannel.sms.total + summary.byChannel.sms.total,
    },
    email: {
      correct: records.byChannel.email.correct + summary.byChannel.email.correct,
      total: records.byChannel.email.total + summary.byChannel.email.total,
    },
  };
  const accuracy = summary.answered > 0 ? summary.correct / summary.answered : 0;
  return {
    ...records,
    bestScore: Math.max(records.bestScore, summary.score),
    bestCombo: Math.max(records.bestCombo, summary.bestCombo),
    gamesPlayed: records.gamesPlayed + 1,
    totalCorrect: records.totalCorrect + summary.correct,
    totalAnswered: records.totalAnswered + summary.answered,
    totalXp: records.totalXp + summary.score,
    recentAccuracy: [...records.recentAccuracy, accuracy].slice(-10),
    byChannel,
  };
}

export function overallAccuracy(records: Records): number {
  return records.totalAnswered > 0 ? records.totalCorrect / records.totalAnswered : 0;
}

export function channelAccuracy(
  records: Records,
  channel: Channel,
): number | null {
  const s = records.byChannel[channel];
  return s.total > 0 ? s.correct / s.total : null;
}
