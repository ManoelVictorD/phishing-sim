// Tela de resultado — nota, pontos, precisão por canal e o ponto fraco para
// treinar depois. Nada de "parabéns genérico": o resultado diz exatamente
// onde o jogador errou e o que treinar.
import type { GameResult, Level } from '../game/types';
import { CATEGORY_LABEL, CHANNEL_LABEL } from '../game/types';

interface ResultsScreenProps {
  result: GameResult;
  level: Level;
  xpToNext: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

const GRADE_TEXT: Record<GameResult['grade'], { title: string; text: string }> = {
  S: { title: 'Impecável!', text: 'Você não caiu em nenhuma isca. O golpe nem tenta mais com você.' },
  A: { title: 'Olho treinado!', text: 'Quase lá — revise o que errou e a próxima é nota S.' },
  B: { title: 'Bom começo!', text: 'Você já desconfia do básico. Treine o canal mais fraco abaixo.' },
  C: { title: 'Dá para melhorar!', text: 'Metade das iscas passou. Leia os sinais com calma na próxima.' },
  D: { title: 'O golpe agradece…', text: 'Desta vez ele ganhou. Jogue de novo — cada rodada ensina um sinal novo.' },
};

function accuracyBar(label: string, correct: number, total: number) {
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-bold text-terra-900">{label}</span>
        <span className="font-display font-black text-terra-800">
          {total > 0 ? `${correct}/${total} · ${pct}%` : 'sem rodadas'}
        </span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-terra-800/15">
        <div
          className="h-full rounded-full bg-gradient-to-r from-terra-700 to-amber-brand transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ResultsScreen({ result, level, xpToNext, onPlayAgain, onHome }: ResultsScreenProps) {
  const grade = GRADE_TEXT[result.grade];
  const byChannel = {
    whatsapp: { correct: 0, total: 0 },
    sms: { correct: 0, total: 0 },
    email: { correct: 0, total: 0 },
  } as Record<keyof typeof CHANNEL_LABEL, { correct: number; total: number }>;
  for (const a of result.answers) {
    byChannel[a.channel].total += 1;
    if (a.correct) byChannel[a.channel].correct += 1;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16">
      <div className="anim-pop mt-6 overflow-hidden rounded-3xl border-2 border-terra-800/20 bg-white shadow-[0_18px_50px_-12px_rgba(67,20,7,0.45)]">
        <div className="bg-terra-900 px-6 py-8 text-center">
          <p className="font-display text-6xl font-black text-amber-brand">{result.grade}</p>
          <p className="mt-2 font-display text-2xl font-black text-cream">{grade.title}</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-cream/80">{grade.text}</p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-terra-800/10 px-2 py-5 text-center">
          <div>
            <p className="font-display text-3xl font-black text-terra-900">{result.totalScore}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">pontos</p>
          </div>
          <div>
            <p className="font-display text-3xl font-black text-terra-900">
              {result.correctCount}/{result.totalRounds}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">acertos</p>
          </div>
          <div>
            <p className="font-display text-3xl font-black text-terra-900">{result.bestCombo}x</p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">melhor combo</p>
          </div>
        </div>
        <div className="space-y-4 border-t border-terra-800/10 px-6 py-5">
          {accuracyBar(CHANNEL_LABEL.whatsapp, byChannel.whatsapp.correct, byChannel.whatsapp.total)}
          {accuracyBar(CHANNEL_LABEL.sms, byChannel.sms.correct, byChannel.sms.total)}
          {accuracyBar(CHANNEL_LABEL.email, byChannel.email.correct, byChannel.email.total)}
        </div>
        <div className="border-t border-terra-800/10 bg-cream px-6 py-5">
          <p className="font-display text-sm font-black uppercase tracking-wide text-terra-800">
            Seu nível: {level.name}
          </p>
          <p className="mt-1 text-sm text-stone-700">
            +{result.xpEarned} XP nesta partida.
            {xpToNext > 0
              ? ` Faltam ${xpToNext} XP para o próximo nível.`
              : ' Você chegou ao nível máximo — agora ensine os outros.'}
          </p>
          {result.weakestChannel ? (
            <p className="mt-2 rounded-xl border-2 border-amber-brand bg-cream-2 px-3.5 py-2.5 text-sm leading-relaxed text-stone-800">
              <strong>Treine depois:</strong> seu canal mais fraco foi{' '}
              <strong>{CHANNEL_LABEL[result.weakestChannel]}</strong>
              {result.weakestCategory ? (
                <>
                  {' '}— e a categoria mais fraca foi <strong>{CATEGORY_LABEL[result.weakestCategory]}</strong>
                </>
              ) : null}
              . Use o treino por canal na tela inicial.
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 px-6 pb-6 sm:flex-row">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 rounded-full bg-terra-800 px-6 py-3.5 font-display text-lg font-black text-cream transition hover:bg-terra-700"
          >
            Jogar de novo
          </button>
          <button
            type="button"
            onClick={onHome}
            className="flex-1 rounded-full border-2 border-terra-800 bg-white px-6 py-3.5 font-display text-lg font-black text-terra-800 transition hover:bg-cream-2"
          >
            Tela inicial
          </button>
        </div>
      </div>
    </div>
  );
}
