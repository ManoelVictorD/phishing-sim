// A46 — fuzzing da entrada não confiável real (auditoria 14/12/2026):
// recordes lidos do localStorage (loadRecords/recordsSchema), casos via
// gameCaseSchema e funções do motor com valores hostis. Invariantes:
// nunca lança; recorde inválido vira o zerado (fail-closed); schema só
// aceita dentro dos limites; pontos/nível/precisão sempre finitos.
// RNG determinístico com semente fixa. FUZZ_RUNS escala (CI: 5000).
import { describe, expect, it } from 'vitest';
import { gameCaseSchema } from '../src/lib/schemas';
import {
  RECORDS_KEY, channelAccuracy, emptyRecords, loadRecords, overallAccuracy,
  recordsSchema,
} from '../src/game/records';
import {
  comboMultiplier, gradeForAccuracy, levelForXp, scoreRound, timeBonus,
  xpToNextLevel,
} from '../src/game/engine';

const RUNS = Number(process.env.FUZZ_RUNS ?? 1000);
function rng(semente: number) {
  let h = semente >>> 0;
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h ^= h >>> 13;
    return (h >>> 0) / 4294967295;
  };
}
const HOSTIS: unknown[] = [
  '__proto__', 'constructor', 'prototype', '', 'x'.repeat(5000), null,
  undefined, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY,
  -1, 0, 1e9, {}, [], ['<script>'], '<script>alert(1)</script>',
  { nome: '<img src=x onerror=alert(1)>' }, '\u0000\u001f\u007f',
];
function lixo(aleatorio: () => number, profundidade = 0): unknown {
  const r = aleatorio();
  if (profundidade > 3 || r < 0.45) return HOSTIS[Math.floor(aleatorio() * HOSTIS.length)];
  if (r < 0.7) return Array.from({ length: Math.floor(aleatorio() * 12) }, () => lixo(aleatorio, profundidade + 1));
  const obj: Record<string, unknown> = {};
  const chaves = ['nome', 'pontos', 'vereditosCertos', 'casos', 'tempoSeg', 'dataISO',
    'version', 'bestScore', 'bestCombo', 'gamesPlayed', 'totalCorrect',
    'totalAnswered', 'totalXp', 'recentAccuracy', 'byChannel', 'whatsapp',
    'sms', 'email', 'correct', 'total', '__proto__', 'constructor'];
  for (let i = 0; i < 6; i++) obj[chaves[Math.floor(aleatorio() * chaves.length)]] = lixo(aleatorio, profundidade + 1);
  return obj;
}

describe('fuzz de recordes/schemas/engine (A46)', () => {
  it(`${RUNS} recordes hostis no storage nunca quebram (fail-closed)`, () => {
    const aleatorio = rng(20261214);
    for (let i = 0; i < RUNS; i++) {
      const bruto = lixo(aleatorio);
      let texto: string;
      try { texto = aleatorio() < 0.5 ? JSON.stringify(bruto) : String(bruto); }
      catch { texto = '{"__proto__":null}'; }
      const records = loadRecords({
        getItem: (k) => (k === RECORDS_KEY ? texto : null),
        setItem: () => undefined,
        removeItem: () => undefined,
      });
      expect(recordsSchema.safeParse(records).success).toBe(true);
      expect(overallAccuracy(records)).toBeGreaterThanOrEqual(0);
      expect(overallAccuracy(records)).toBeLessThanOrEqual(1);
      for (const canal of ['whatsapp', 'sms', 'email'] as const) {
        const acc = channelAccuracy(records, canal);
        if (acc !== null) { expect(acc).toBeGreaterThanOrEqual(0); expect(acc).toBeLessThanOrEqual(1); }
      }
    }
    expect(loadRecords({ getItem: () => { throw new Error('x'); }, setItem: () => undefined, removeItem: () => undefined }))
      .toEqual(emptyRecords());
  });

  it(`${RUNS} casos hostis no schema nunca lançam e só passam dentro dos limites`, () => {
    const aleatorio = rng(7);
    for (let i = 0; i < RUNS; i++) {
      const r = gameCaseSchema.safeParse(lixo(aleatorio));
      if (r.success) {
        expect(r.data.id).toMatch(/^[a-z0-9-]+$/);
        expect(r.data.body.length).toBeLessThanOrEqual(2000);
        expect(r.data.signals.length).toBeLessThanOrEqual(6);
      }
    }
  });

  it('motor com valores hostis devolve sempre números finitos na faixa', () => {
    const aleatorio = rng(99);
    for (let i = 0; i < RUNS; i++) {
      const n = HOSTIS[Math.floor(aleatorio() * HOSTIS.length)] as number;
      expect(Number.isFinite(comboMultiplier(n))).toBe(true);
      expect(timeBonus(n)).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(levelForXp(n).minXp)).toBe(true);
      expect(xpToNextLevel(n)).toBeGreaterThanOrEqual(0);
      expect(['S', 'A', 'B', 'C', 'D']).toContain(gradeForAccuracy(n));
      const pontos = scoreRound(
        HOSTIS[Math.floor(aleatorio() * HOSTIS.length)] as never,
        HOSTIS[Math.floor(aleatorio() * HOSTIS.length)] as never,
        n, n, aleatorio() < 0.5,
      );
      expect(Number.isFinite(pontos)).toBe(true);
      expect(pontos).toBeGreaterThanOrEqual(0);
    }
  });
});
