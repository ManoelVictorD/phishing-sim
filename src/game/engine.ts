// Motor do jogo — puro, sem React, sem DOM, sem rede. Toda a regra de
// pontuação, combo, nível e nota vive aqui e é coberta por testes.
//
// Regras de pontuação (documentadas no README):
// - Base por dificuldade: fácil 100, médio 150, difícil 200.
// - Confiança multiplica: certeza ×1,5 · acho que sim ×1,0 · chute ×0,6.
// - Combo: cada acerto seguido soma +10% (teto +100%, isto é, ×2).
// - Bônus de rapidez: respondeu em até 10 s, +50; até 20 s, +25; acima, +0.
// - Errou: 0 pontos e o combo zera.
// - XP ganho na partida = pontos totais (1 ponto = 1 XP).

import { ALL_CASES } from './cases';
import type {
  Answer,
  Channel,
  Confidence,
  Difficulty,
  GameCase,
  GameResult,
  Level,
} from './types';
import { LEVELS } from './types';

export const ROUNDS_PER_GAME = 10;

export const BASE_POINTS: Record<Difficulty, number> = {
  facil: 100,
  medio: 150,
  dificil: 200,
};

export const CONFIDENCE_MULTIPLIER: Record<Confidence, number> = {
  certeza: 1.5,
  acho: 1.0,
  chute: 0.6,
};

/** Teto do multiplicador de combo: +100% (×2) a partir de 10 acertos seguidos. */
export const MAX_COMBO_BONUS = 1.0;

export function comboMultiplier(combo: number): number {
  if (!Number.isFinite(combo) || combo <= 0) return 1;
  return 1 + Math.min(combo, 10) * 0.1;
}

export function timeBonus(timeMs: number): number {
  if (!Number.isFinite(timeMs) || timeMs < 0) return 0;
  if (timeMs <= 10_000) return 50;
  if (timeMs <= 20_000) return 25;
  return 0;
}

/**
 * Pontos de uma rodada. Erro = 0 (e o combo zera — ver `nextCombo`).
 * Entrada inválida (dificuldade/confiança desconhecida) falha fechada: 0.
 */
export function scoreRound(
  difficulty: Difficulty,
  confidence: Confidence,
  comboBefore: number,
  timeMs: number,
  correct: boolean,
): number {
  if (!correct) return 0;
  // hasOwn: '__proto__'/'constructor' herdados do Object.prototype não
  // são dificuldade/confiança válidas (fuzz A46 14/12/2026: devolvia NaN).
  const base = Object.hasOwn(BASE_POINTS, difficulty) ? BASE_POINTS[difficulty] : undefined;
  const mult = Object.hasOwn(CONFIDENCE_MULTIPLIER, confidence)
    ? CONFIDENCE_MULTIPLIER[confidence]
    : undefined;
  if (typeof base !== 'number' || typeof mult !== 'number') return 0;
  return Math.round(base * mult * comboMultiplier(comboBefore)) + timeBonus(timeMs);
}

/** Combo após uma resposta: acerto soma 1, erro zera. */
export function nextCombo(comboBefore: number, correct: boolean): number {
  return correct ? comboBefore + 1 : 0;
}

export function levelForXp(xp: number): Level {
  const safe = Number.isFinite(xp) && xp > 0 ? Math.floor(xp) : 0;
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (safe >= level.minXp) current = level;
  }
  return current;
}

/** XP que falta para o próximo nível (0 quando já está no último). */
export function xpToNextLevel(xp: number): number {
  const safe = Number.isFinite(xp) && xp > 0 ? Math.floor(xp) : 0;
  const next = LEVELS.find((level) => level.minXp > safe);
  return next ? next.minXp - safe : 0;
}

export function gradeForAccuracy(accuracy: number): GameResult['grade'] {
  if (!Number.isFinite(accuracy) || accuracy < 0) return 'D';
  if (accuracy >= 0.95) return 'S';
  if (accuracy >= 0.8) return 'A';
  if (accuracy >= 0.65) return 'B';
  if (accuracy >= 0.5) return 'C';
  return 'D';
}

export interface DeckOptions {
  /** Filtrar por canal (treino por canal). Sem filtro = todos os canais. */
  channel?: Channel;
  /** Filtrar por dificuldade. Sem filtro = todas. */
  difficulty?: Difficulty;
  /** Quantidade de rodadas (padrão: 10). */
  rounds?: number;
  /** Semente para embaralhar de forma determinística (testes). */
  seed?: number;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Monta o baralho da partida: filtra, embaralha (Fisher–Yates) e corta no
 * número de rodadas. Nunca repete um caso na mesma partida. Se o filtro
 * deixar menos casos que as rodadas, devolve o que houver (sem inventar).
 */
export function buildDeck(options: DeckOptions = {}): GameCase[] {
  const rounds = options.rounds ?? ROUNDS_PER_GAME;
  if (!Number.isFinite(rounds) || rounds <= 0) return [];
  let pool = ALL_CASES;
  if (options.channel) pool = pool.filter((c) => c.channel === options.channel);
  if (options.difficulty) pool = pool.filter((c) => c.difficulty === options.difficulty);
  const deck = [...pool];
  const random = options.seed !== undefined ? mulberry32(options.seed) : Math.random;
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.slice(0, Math.min(rounds, deck.length));
}

/** Menor canal/categoria por precisão (desempate: o que teve mais rodadas). */
function weakestBy<T extends string>(
  answers: Answer[],
  key: (a: Answer) => T,
): T | null {
  if (answers.length === 0) return null;
  const stats = new Map<T, { correct: number; total: number }>();
  for (const a of answers) {
    const k = key(a);
    const s = stats.get(k) ?? { correct: 0, total: 0 };
    s.total += 1;
    if (a.correct) s.correct += 1;
    stats.set(k, s);
  }
  let weakest: T | null = null;
  let weakestRate = 2;
  let weakestTotal = 0;
  for (const [k, s] of stats) {
    const rate = s.correct / s.total;
    if (rate < weakestRate || (rate === weakestRate && s.total > weakestTotal)) {
      weakest = k;
      weakestRate = rate;
      weakestTotal = s.total;
    }
  }
  return weakest;
}

/** Fecha a partida: consolida pontos, nota, canal/categoria mais fracos. */
export function finishGame(answers: Answer[]): GameResult {
  const totalRounds = answers.length;
  const correctCount = answers.filter((a) => a.correct).length;
  const totalScore = answers.reduce((sum, a) => sum + a.points, 0);
  const accuracy = totalRounds > 0 ? correctCount / totalRounds : 0;
  let bestCombo = 0;
  let combo = 0;
  for (const a of answers) {
    combo = nextCombo(combo, a.correct);
    bestCombo = Math.max(bestCombo, combo);
  }
  return {
    totalScore,
    correctCount,
    totalRounds,
    bestCombo,
    accuracy,
    grade: gradeForAccuracy(accuracy),
    weakestChannel: weakestBy(answers, (a) => a.channel),
    weakestCategory: weakestBy(answers, (a) => a.category),
    answers,
    xpEarned: totalScore,
  };
}

/** Responde uma rodada e devolve a resposta pronta (o estado vive na tela). */
export function answerRound(
  gameCase: GameCase,
  saidScam: boolean,
  confidence: Confidence,
  comboBefore: number,
  timeMs: number,
): Answer {
  const correct = saidScam === gameCase.isScam;
  return {
    caseId: gameCase.id,
    saidScam,
    correct,
    confidence,
    points: scoreRound(gameCase.difficulty, confidence, comboBefore, timeMs, correct),
    timeMs: Number.isFinite(timeMs) ? Math.max(0, timeMs) : 0,
    channel: gameCase.channel,
    category: gameCase.category,
    difficulty: gameCase.difficulty,
  };
}
