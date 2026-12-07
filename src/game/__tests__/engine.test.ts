import { describe, expect, it } from 'vitest';
import {
  answerRound,
  buildDeck,
  comboMultiplier,
  finishGame,
  gradeForAccuracy,
  levelForXp,
  nextCombo,
  scoreRound,
  timeBonus,
  xpToNextLevel,
} from '../engine';
import { ALL_CASES } from '../cases';
import type { Answer, GameCase } from '../types';

function fakeCase(overrides: Partial<GameCase> = {}): GameCase {
  return {
    id: 'teste-1',
    channel: 'whatsapp',
    sender: 'Teste',
    senderDetail: 'teste',
    body: 'Mensagem de teste.',
    isScam: true,
    category: 'urgencia',
    difficulty: 'facil',
    signals: [
      { label: 'Sinal 1', detail: 'Detalhe 1.' },
      { label: 'Sinal 2', detail: 'Detalhe 2.' },
    ],
    tip: 'Dica de teste.',
    source: 'Teste.',
    ...overrides,
  };
}

describe('scoreRound — pontuação', () => {
  it('base por dificuldade: fácil 100, médio 150, difícil 200 (confiança "acho", sem combo, sem bônus)', () => {
    expect(scoreRound('facil', 'acho', 0, 30_000, true)).toBe(100);
    expect(scoreRound('medio', 'acho', 0, 30_000, true)).toBe(150);
    expect(scoreRound('dificil', 'acho', 0, 30_000, true)).toBe(200);
  });

  it('confiança multiplica: certeza ×1,5 · chute ×0,6', () => {
    expect(scoreRound('facil', 'certeza', 0, 30_000, true)).toBe(150);
    expect(scoreRound('facil', 'chute', 0, 30_000, true)).toBe(60);
    expect(scoreRound('medio', 'certeza', 0, 30_000, true)).toBe(225);
  });

  it('combo soma +10% por acerto seguido, com teto ×2', () => {
    expect(comboMultiplier(0)).toBe(1);
    expect(comboMultiplier(1)).toBe(1.1);
    expect(comboMultiplier(5)).toBe(1.5);
    expect(comboMultiplier(10)).toBe(2);
    expect(comboMultiplier(99)).toBe(2);
    expect(comboMultiplier(-3)).toBe(1);
    expect(scoreRound('facil', 'acho', 3, 30_000, true)).toBe(130);
  });

  it('bônus de rapidez: ≤10 s +50 · ≤20 s +25 · acima +0', () => {
    expect(timeBonus(5_000)).toBe(50);
    expect(timeBonus(10_000)).toBe(50);
    expect(timeBonus(15_000)).toBe(25);
    expect(timeBonus(20_000)).toBe(25);
    expect(timeBonus(20_001)).toBe(0);
    expect(timeBonus(-1)).toBe(0);
    expect(timeBonus(Number.NaN)).toBe(0);
  });

  it('erro vale 0 e não ganha bônus de rapidez', () => {
    expect(scoreRound('dificil', 'certeza', 9, 1_000, false)).toBe(0);
  });

  it('entrada inválida falha fechada: 0 pontos, nunca NaN', () => {
    const badDifficulty = scoreRound('impossivel' as never, 'acho', 0, 30_000, true);
    const badConfidence = scoreRound('facil', 'talvez' as never, 0, 30_000, true);
    expect(badDifficulty).toBe(0);
    expect(badConfidence).toBe(0);
    expect(Number.isFinite(badDifficulty)).toBe(true);
  });
});

describe('nextCombo', () => {
  it('acerto soma 1, erro zera', () => {
    expect(nextCombo(0, true)).toBe(1);
    expect(nextCombo(4, true)).toBe(5);
    expect(nextCombo(4, false)).toBe(0);
  });
});

describe('níveis e nota', () => {
  it('levelForXp segue os marcos: 0/500/1500/3000/6000', () => {
    expect(levelForXp(0).name).toBe('Aprendiz do Olho');
    expect(levelForXp(499).name).toBe('Aprendiz do Olho');
    expect(levelForXp(500).name).toBe('Detetive de Mensagens');
    expect(levelForXp(1499).name).toBe('Detetive de Mensagens');
    expect(levelForXp(1500).name).toBe('Caçador de Golpes');
    expect(levelForXp(3000).name).toBe('Sentinela Digital');
    expect(levelForXp(6000).name).toBe('Lenda Anti-Golpe');
    expect(levelForXp(99_999).name).toBe('Lenda Anti-Golpe');
    expect(levelForXp(-50).name).toBe('Aprendiz do Olho');
    expect(levelForXp(Number.NaN).name).toBe('Aprendiz do Olho');
  });

  it('xpToNextLevel: falta o que falta; 0 no nível máximo', () => {
    expect(xpToNextLevel(0)).toBe(500);
    expect(xpToNextLevel(499)).toBe(1);
    expect(xpToNextLevel(6000)).toBe(0);
    expect(xpToNextLevel(99_999)).toBe(0);
  });

  it('gradeForAccuracy: S ≥95% · A ≥80% · B ≥65% · C ≥50% · D abaixo', () => {
    expect(gradeForAccuracy(1)).toBe('S');
    expect(gradeForAccuracy(0.95)).toBe('S');
    expect(gradeForAccuracy(0.9)).toBe('A');
    expect(gradeForAccuracy(0.8)).toBe('A');
    expect(gradeForAccuracy(0.7)).toBe('B');
    expect(gradeForAccuracy(0.65)).toBe('B');
    expect(gradeForAccuracy(0.55)).toBe('C');
    expect(gradeForAccuracy(0.5)).toBe('C');
    expect(gradeForAccuracy(0.3)).toBe('D');
    expect(gradeForAccuracy(0)).toBe('D');
    expect(gradeForAccuracy(Number.NaN)).toBe('D');
  });
});

describe('buildDeck — baralho da partida', () => {
  it('padrão: 10 casos, sem repetição', () => {
    const deck = buildDeck();
    expect(deck).toHaveLength(10);
    expect(new Set(deck.map((c) => c.id)).size).toBe(10);
  });

  it('filtro por canal devolve só aquele canal', () => {
    const deck = buildDeck({ channel: 'sms', rounds: 10 });
    expect(deck.length).toBeGreaterThan(0);
    expect(deck.every((c) => c.channel === 'sms')).toBe(true);
  });

  it('filtro por dificuldade devolve só aquela dificuldade', () => {
    const deck = buildDeck({ difficulty: 'dificil', rounds: 10 });
    expect(deck.length).toBeGreaterThan(0);
    expect(deck.every((c) => c.difficulty === 'dificil')).toBe(true);
  });

  it('semente determinística: mesma seed, mesma ordem; seed diferente, ordem diferente', () => {
    const a = buildDeck({ seed: 42 });
    const b = buildDeck({ seed: 42 });
    const c = buildDeck({ seed: 7 });
    expect(a.map((x) => x.id)).toEqual(b.map((x) => x.id));
    expect(a.map((x) => x.id)).not.toEqual(c.map((x) => x.id));
  });

  it('rodadas acima do total devolvem o baralho inteiro, sem inventar caso', () => {
    const deck = buildDeck({ rounds: 999 });
    expect(deck).toHaveLength(ALL_CASES.length);
  });

  it('rodadas inválidas devolvem baralho vazio (nunca quebra)', () => {
    expect(buildDeck({ rounds: 0 })).toEqual([]);
    expect(buildDeck({ rounds: -5 })).toEqual([]);
    expect(buildDeck({ rounds: Number.NaN })).toEqual([]);
  });
});

describe('answerRound e finishGame', () => {
  it('acerto de golpe: saidScam=true em caso isScam=true', () => {
    const answer = answerRound(fakeCase({ isScam: true }), true, 'acho', 0, 30_000);
    expect(answer.correct).toBe(true);
    expect(answer.points).toBe(100);
    expect(answer.channel).toBe('whatsapp');
  });

  it('acerto de legítimo: saidScam=false em caso isScam=false', () => {
    const answer = answerRound(fakeCase({ isScam: false }), false, 'certeza', 0, 5_000);
    expect(answer.correct).toBe(true);
    // 100 × 1,5 + 50 de rapidez = 200
    expect(answer.points).toBe(200);
  });

  it('finishGame consolida pontos, acertos, melhor combo e nota', () => {
    const answers: Answer[] = [
      answerRound(fakeCase({ id: 'a', channel: 'whatsapp' }), true, 'acho', 0, 30_000),
      answerRound(fakeCase({ id: 'b', channel: 'sms', isScam: false }), false, 'acho', 1, 30_000),
      answerRound(fakeCase({ id: 'c', channel: 'email' }), false, 'acho', 2, 30_000), // errou
      answerRound(fakeCase({ id: 'd', channel: 'email' }), true, 'acho', 0, 30_000),
    ];
    const result = finishGame(answers);
    expect(result.correctCount).toBe(3);
    expect(result.totalRounds).toBe(4);
    expect(result.accuracy).toBe(0.75);
    expect(result.grade).toBe('B');
    expect(result.bestCombo).toBe(2);
    expect(result.totalScore).toBe(100 + 110 + 0 + 100);
    expect(result.xpEarned).toBe(result.totalScore);
    expect(result.weakestChannel).toBe('email');
  });

  it('finishGame com 0 respostas não divide por zero', () => {
    const result = finishGame([]);
    expect(result.accuracy).toBe(0);
    expect(result.grade).toBe('D');
    expect(result.weakestChannel).toBeNull();
    expect(result.weakestCategory).toBeNull();
  });
});
