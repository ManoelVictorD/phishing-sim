// Tela do jogo — uma rodada por vez: a mensagem chega, o jogador decide
// ("É golpe" / "É legítimo") com o nível de confiança, e a explicação
// aparece na hora, com os sinais revelados um por um.
//
// Estado (máquina explícita, A22): answering → revealed → (próxima) … → fim.
// Erro em qualquer ponto falha fechado: sem caso, a tela mostra erro e volta
// ao início — nunca tela branca.
import { useEffect, useMemo, useRef, useState } from 'react';
import { answerRound, finishGame, nextCombo } from '../game/engine';
import type { Answer, Confidence, GameCase, GameResult } from '../game/types';
import {
  CATEGORY_LABEL,
  CONFIDENCE_LABEL,
  DIFFICULTY_LABEL,
} from '../game/types';
import { MessageCard } from './MessageCard';

interface GameScreenProps {
  deck: GameCase[];
  /** Título da partida (ex.: "Partida clássica", "Treino — WhatsApp"). */
  title: string;
  onFinish: (result: GameResult) => void;
  onExit: () => void;
}

export function GameScreen({ deck, title, onFinish, onExit }: GameScreenProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'answering' | 'revealed'>('answering');
  const [confidence, setConfidence] = useState<Confidence>('acho');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lastAnswer, setLastAnswer] = useState<Answer | null>(null);
  const roundStartRef = useRef<number>(0);

  const gameCase = deck[index];
  const totalRounds = deck.length;
  const progress = totalRounds > 0 ? (index / totalRounds) * 100 : 0;

  useEffect(() => {
    roundStartRef.current = Date.now();
  }, [index, phase]);

  const revealedSignals = useMemo(() => gameCase?.signals ?? [], [gameCase]);

  if (!gameCase) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="font-display text-2xl font-black text-terra-900">Não há casos nesta partida.</p>
        <p className="mt-2 text-stone-600">O baralho veio vazio — volte e escolha outro modo.</p>
        <button
          type="button"
          onClick={onExit}
          className="mt-6 rounded-full bg-terra-800 px-6 py-3 font-display font-bold text-cream hover:bg-terra-700"
        >
          Voltar ao início
        </button>
      </div>
    );
  }

  const handleAnswer = (saidScam: boolean) => {
    if (phase !== 'answering') return;
    const timeMs = Date.now() - roundStartRef.current;
    const answer = answerRound(gameCase, saidScam, confidence, combo, timeMs);
    setLastAnswer(answer);
    setAnswers((prev) => [...prev, answer]);
    setScore((prev) => prev + answer.points);
    setCombo((prev) => nextCombo(prev, answer.correct));
    setPhase('revealed');
  };

  const handleNext = () => {
    if (index + 1 >= totalRounds) {
      onFinish(finishGame([...answers]));
      return;
    }
    setIndex((i) => i + 1);
    setPhase('answering');
    setLastAnswer(null);
  };

  const confidenceOptions: Confidence[] = ['certeza', 'acho', 'chute'];

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16">
      {/* HUD — placar, combo, progresso */}
      <div className="sticky top-0 z-10 -mx-4 bg-cream/95 px-4 pb-3 pt-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="rounded-full border-2 border-terra-800/20 bg-white px-3 py-1.5 text-sm font-bold text-terra-800 hover:border-terra-800"
          >
            ← Sair
          </button>
          <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-terra-800">{title}</p>
          <p aria-live="polite" className="rounded-full bg-terra-800 px-3 py-1.5 font-display text-sm font-black text-amber-brand">
            {score} pts
          </p>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div
            className="h-3 flex-1 overflow-hidden rounded-full bg-terra-800/15"
            role="progressbar"
            aria-valuenow={index + (phase === 'revealed' ? 1 : 0)}
            aria-valuemin={0}
            aria-valuemax={totalRounds}
            aria-label={`Rodada ${index + 1} de ${totalRounds}`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-terra-700 via-terra-500 to-amber-brand transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-display text-sm font-bold text-terra-800">
            {index + 1}/{totalRounds}
          </span>
          {combo >= 2 ? (
            <span className="anim-combo rounded-full bg-amber-brand px-2.5 py-1 font-display text-xs font-black text-terra-950">
              🔥 {combo}x combo
            </span>
          ) : null}
        </div>
      </div>

      {/* A mensagem */}
      <div key={gameCase.id} className={phase === 'revealed' && lastAnswer && !lastAnswer.correct ? 'anim-shake' : ''}>
        <MessageCard gameCase={gameCase} />
      </div>

      {/* Resposta */}
      {phase === 'answering' ? (
        <div className="anim-rise mt-5">
          <p className="text-center font-display text-lg font-black text-terra-900">
            É golpe ou é legítimo?
          </p>
          <p className="mt-1 text-center text-sm text-stone-600">
            Olhe o remetente, o link e a pressa — depois decida.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Nível de confiança">
            {confidenceOptions.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setConfidence(c)}
                aria-pressed={confidence === c}
                className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition ${
                  confidence === c
                    ? 'border-terra-800 bg-terra-800 text-cream'
                    : 'border-terra-800/25 bg-white text-terra-800 hover:border-terra-800'
                }`}
              >
                {CONFIDENCE_LABEL[c]}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleAnswer(true)}
              className="rounded-2xl bg-terra-800 px-4 py-5 font-display text-xl font-black text-cream shadow-[0_10px_30px_-8px_rgba(124,45,18,0.6)] transition hover:bg-terra-700 active:scale-[0.98]"
            >
              🚨 É GOLPE
            </button>
            <button
              type="button"
              onClick={() => handleAnswer(false)}
              className="rounded-2xl bg-amber-brand px-4 py-5 font-display text-xl font-black text-terra-950 shadow-[0_10px_30px_-8px_rgba(217,119,6,0.55)] transition hover:bg-amber-deep hover:text-cream active:scale-[0.98]"
            >
              ✓ É LEGÍTIMO
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-stone-500">
            Dificuldade: {DIFFICULTY_LABEL[gameCase.difficulty]} · Categoria: {CATEGORY_LABEL[gameCase.category]} ·
            Confiança vale pontos: certeza ×1,5 · chute ×0,6
          </p>
        </div>
      ) : (
        lastAnswer && (
          <div className="anim-rise mt-5 overflow-hidden rounded-2xl border-2 border-terra-800/20 bg-white shadow-[0_18px_50px_-12px_rgba(67,20,7,0.4)]">
            <div
              className={`px-5 py-4 text-center ${
                lastAnswer.correct ? 'bg-amber-brand text-terra-950' : 'bg-terra-800 text-cream'
              }`}
            >
              <p className="font-display text-2xl font-black">
                {lastAnswer.correct
                  ? '✓ Você acertou!'
                  : `✕ Era ${gameCase.isScam ? 'GOLPE' : 'LEGÍTIMO'} — você errou`}
              </p>
              <p className="mt-1 text-sm font-bold opacity-90">
                {lastAnswer.correct
                  ? `+${lastAnswer.points} pontos · ${combo >= 2 ? `${combo} acertos em sequência` : 'primeiro acerto'}`
                  : 'Sem pontos nesta — o combo zerou. Respire e leia os sinais.'}
              </p>
            </div>
            <div className="px-5 py-4">
              <p className="font-display text-sm font-black uppercase tracking-wide text-terra-800">
                Por que {gameCase.isScam ? 'é golpe' : 'é legítimo'} — os sinais:
              </p>
              <ul className="mt-3 space-y-3">
                {revealedSignals.map((signal, i) => (
                  <li
                    key={signal.label}
                    className="anim-rise flex gap-3 rounded-xl bg-cream px-3.5 py-3"
                    style={{ animationDelay: `${i * 120}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terra-800 font-display text-sm font-black text-amber-brand"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-display font-bold text-terra-900">{signal.label}</p>
                      <p className="text-sm leading-relaxed text-stone-700">{signal.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border-2 border-amber-brand bg-cream-2 px-4 py-3">
                <p className="font-display text-sm font-black uppercase tracking-wide text-terra-800">Na vida real</p>
                <p className="mt-1 text-sm leading-relaxed text-stone-800">{gameCase.tip}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="mt-5 w-full rounded-full bg-terra-800 px-6 py-3.5 font-display text-lg font-black text-cream transition hover:bg-terra-700 active:scale-[0.99]"
              >
                {index + 1 >= totalRounds ? 'Ver resultado →' : 'Próxima mensagem →'}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
