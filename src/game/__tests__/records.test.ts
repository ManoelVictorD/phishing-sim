import { describe, expect, it } from 'vitest';
import {
  applyGameResult,
  channelAccuracy,
  emptyRecords,
  loadRecords,
  overallAccuracy,
  saveRecords,
} from '../records';
import type { StorageLike } from '../records';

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

function throwingStorage(): StorageLike {
  return {
    getItem: () => {
      throw new Error('indisponível');
    },
    setItem: () => {
      throw new Error('cheio');
    },
    removeItem: () => {
      throw new Error('indisponível');
    },
  };
}

describe('records — leitura fail-closed (A10)', () => {
  it('sem dado salvo, devolve recordes zerados', () => {
    expect(loadRecords(memoryStorage())).toEqual(emptyRecords());
  });

  it('JSON corrompido vira recordes zerados, nunca quebra', () => {
    const storage = memoryStorage({ 'phishing-sim:records:v1': '{não é json' });
    expect(loadRecords(storage)).toEqual(emptyRecords());
  });

  it('versão desconhecida ou campo inválido vira recordes zerados', () => {
    const storage = memoryStorage({
      'phishing-sim:records:v1': JSON.stringify({ version: 99, bestScore: -5 }),
    });
    expect(loadRecords(storage)).toEqual(emptyRecords());
  });

  it('storage indisponível (exceção) vira recordes zerados', () => {
    expect(loadRecords(throwingStorage())).toEqual(emptyRecords());
  });

  it('saveRecords com storage cheio não lança (o jogo continua)', () => {
    expect(() => saveRecords(throwingStorage(), emptyRecords())).not.toThrow();
  });
});

describe('records — agregação', () => {
  it('applyGameResult soma tudo e atualiza melhor pontuação/combo', () => {
    const r0 = emptyRecords();
    const r1 = applyGameResult(r0, {
      score: 850,
      bestCombo: 4,
      correct: 8,
      answered: 10,
      byChannel: {
        whatsapp: { correct: 3, total: 4 },
        sms: { correct: 3, total: 3 },
        email: { correct: 2, total: 3 },
      },
    });
    expect(r1.bestScore).toBe(850);
    expect(r1.bestCombo).toBe(4);
    expect(r1.gamesPlayed).toBe(1);
    expect(r1.totalCorrect).toBe(8);
    expect(r1.totalAnswered).toBe(10);
    expect(r1.totalXp).toBe(850);
    expect(r1.recentAccuracy).toEqual([0.8]);
    expect(r1.byChannel.sms).toEqual({ correct: 3, total: 3 });

    const r2 = applyGameResult(r1, {
      score: 400,
      bestCombo: 2,
      correct: 5,
      answered: 10,
      byChannel: {
        whatsapp: { correct: 2, total: 4 },
        sms: { correct: 1, total: 3 },
        email: { correct: 2, total: 3 },
      },
    });
    expect(r2.bestScore).toBe(850); // mantém o melhor
    expect(r2.bestCombo).toBe(4);
    expect(r2.gamesPlayed).toBe(2);
    expect(r2.totalXp).toBe(1250);
    expect(r2.recentAccuracy).toEqual([0.8, 0.5]);
  });

  it('recentAccuracy guarda no máximo as últimas 10 partidas', () => {
    let r = emptyRecords();
    for (let i = 0; i < 12; i++) {
      r = applyGameResult(r, {
        score: 100,
        bestCombo: 1,
        correct: 10,
        answered: 10,
        byChannel: {
          whatsapp: { correct: 4, total: 4 },
          sms: { correct: 3, total: 3 },
          email: { correct: 3, total: 3 },
        },
      });
    }
    expect(r.recentAccuracy).toHaveLength(10);
    expect(r.gamesPlayed).toBe(12);
  });

  it('overallAccuracy e channelAccuracy: null quando não há rodadas', () => {
    const r = emptyRecords();
    expect(overallAccuracy(r)).toBe(0);
    expect(channelAccuracy(r, 'whatsapp')).toBeNull();
    const r1 = applyGameResult(r, {
      score: 100,
      bestCombo: 1,
      correct: 1,
      answered: 2,
      byChannel: {
        whatsapp: { correct: 1, total: 2 },
        sms: { correct: 0, total: 0 },
        email: { correct: 0, total: 0 },
      },
    });
    expect(overallAccuracy(r1)).toBe(0.5);
    expect(channelAccuracy(r1, 'whatsapp')).toBe(0.5);
    expect(channelAccuracy(r1, 'sms')).toBeNull();
  });
});
