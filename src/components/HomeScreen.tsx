// Tela inicial — o radar, a proposta do jogo e os modos.
//
// O jogo é o TREINO; o checa-golpe (projeto irmão) é o PROTETOR. Aqui não
// se cola mensagem para verificar: aqui se TREINA o olho, com casos reais.
import { levelForXp } from '../game/engine';
import type { Records } from '../game/records';
import { overallAccuracy } from '../game/records';
import type { Channel } from '../game/types';
import { CHANNEL_LABEL } from '../game/types';
import { Radar3D } from './Radar3D';

interface HomeScreenProps {
  records: Records;
  onPlayClassic: () => void;
  onPlayChannel: (channel: Channel) => void;
  onRecords: () => void;
  onCompany: () => void;
}

export function HomeScreen({ records, onPlayClassic, onPlayChannel, onRecords, onCompany }: HomeScreenProps) {
  const level = levelForXp(records.totalXp);
  const overall = overallAccuracy(records);
  const channels: Channel[] = ['whatsapp', 'sms', 'email'];

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16">
      <header className="pt-8 text-center">
        <Radar3D size={280} />
        <p className="mt-2 font-display text-xs font-black uppercase tracking-[0.3em] text-terra-700">
          Treino anti-golpe · em pt-BR
        </p>
        <h1 className="mt-2 font-display text-5xl font-black leading-none tracking-tight text-terra-900 sm:text-6xl">
          PHISHING
          <span className="block text-terra-600">SIM</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-stone-700">
          O golpe chega por mensagem — e você tem 10 segundos para decidir se é golpe.
          Treine o olho com casos reais brasileiros e pare de cair em isca.
        </p>
      </header>

      {/* O porquê — a dor, com os números da tarefa */}
      <section aria-label="Por que treinar" className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-3">
        <div className="rounded-2xl border-2 border-terra-800/15 bg-white px-2 py-3">
          <p className="font-display text-2xl font-black text-terra-900 sm:text-3xl">201</p>
          <p className="mt-1 text-[11px] font-bold uppercase leading-tight tracking-wide text-stone-500">
            tentativas de golpe por pessoa, por ano
          </p>
        </div>
        <div className="rounded-2xl border-2 border-terra-800/15 bg-white px-2 py-3">
          <p className="font-display text-2xl font-black text-terra-900 sm:text-3xl">42%</p>
          <p className="mt-1 text-[11px] font-bold uppercase leading-tight tracking-wide text-stone-500">
            confiam que reconhecem uma fraude
          </p>
        </div>
        <div className="rounded-2xl border-2 border-terra-800/15 bg-white px-2 py-3">
          <p className="font-display text-2xl font-black text-terra-900 sm:text-3xl">R$ 1.287</p>
          <p className="mt-1 text-[11px] font-bold uppercase leading-tight tracking-wide text-stone-500">
            perdidos em média por golpe evitado
          </p>
        </div>
      </section>
      <p className="mt-2 text-center text-[11px] text-stone-400">Fonte: GASA 2026 (Global Anti-Scam Alliance).</p>

      {/* Nível atual */}
      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-terra-900 px-5 py-4 text-cream">
        <div>
          <p className="font-display text-sm font-black uppercase tracking-wide text-amber-brand">Seu nível</p>
          <p className="font-display text-xl font-black">{level.name}</p>
          <p className="text-xs text-cream/70">{records.totalXp} XP · {records.gamesPlayed} partidas</p>
        </div>
        <div className="text-right">
          <p className="font-display text-3xl font-black text-amber-brand">
            {records.totalAnswered > 0 ? `${Math.round(overall * 100)}%` : '—'}
          </p>
          <p className="text-xs text-cream/70">precisão geral</p>
        </div>
      </div>

      {/* Modos */}
      <section aria-label="Modos de jogo" className="mt-5 space-y-3">
        <button
          type="button"
          onClick={onPlayClassic}
          className="anim-float w-full rounded-3xl bg-terra-800 px-6 py-5 text-left shadow-[0_18px_40px_-12px_rgba(124,45,18,0.65)] transition hover:bg-terra-700 active:scale-[0.99]"
        >
          <span className="font-display text-2xl font-black text-cream">▶ Jogar — 10 rodadas</span>
          <span className="mt-1 block text-sm text-cream/80">
            Mensagens de todos os canais, misturadas. Pontos, combo e nota no final.
          </span>
        </button>

        <div>
          <p className="mb-2 font-display text-sm font-black uppercase tracking-wide text-terra-800">
            Treino por canal — foque no seu ponto fraco
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {channels.map((channel) => (
              <button
                key={channel}
                type="button"
                onClick={() => onPlayChannel(channel)}
                className="rounded-2xl border-2 border-terra-800/20 bg-white px-3 py-4 font-display text-base font-black text-terra-900 transition hover:border-terra-800 hover:bg-cream-2 active:scale-[0.98]"
              >
                {CHANNEL_LABEL[channel]}
                <span className="mt-0.5 block text-xs font-bold text-stone-500">só {CHANNEL_LABEL[channel]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRecords}
            className="rounded-2xl border-2 border-terra-800/20 bg-white px-4 py-4 text-left transition hover:border-terra-800 active:scale-[0.98]"
          >
            <span className="font-display text-lg font-black text-terra-900">🏆 Recordes</span>
            <span className="mt-0.5 block text-xs font-bold text-stone-500">melhor pontuação · precisão por canal</span>
          </button>
          <button
            type="button"
            onClick={onCompany}
            className="rounded-2xl border-2 border-terra-800/20 bg-white px-4 py-4 text-left transition hover:border-terra-800 active:scale-[0.98]"
          >
            <span className="font-display text-lg font-black text-terra-900">🏢 Modo empresa</span>
            <span className="mt-0.5 block text-xs font-bold text-stone-500">treine a equipe · relatório local</span>
          </button>
        </div>
      </section>

      {/* Como jogar */}
      <section aria-label="Como jogar" className="mt-6 rounded-2xl border-2 border-terra-800/15 bg-white px-5 py-4">
        <h2 className="font-display text-lg font-black text-terra-900">Como jogar</h2>
        <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-stone-700">
          <li className="flex gap-3">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terra-800 font-display text-xs font-black text-amber-brand">1</span>
            <span><strong>Leia a mensagem</strong> como ela chegou — WhatsApp, SMS ou e-mail, com o visual do canal.</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terra-800 font-display text-xs font-black text-amber-brand">2</span>
            <span><strong>Decida:</strong> “É golpe” ou “É legítimo” — e diga o quanto tem certeza. Certeza vale mais pontos; chute vale menos.</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terra-800 font-display text-xs font-black text-amber-brand">3</span>
            <span><strong>Aprenda na hora:</strong> cada rodada explica os sinais do golpe (ou por que a mensagem é legítima) e o que fazer na vida real.</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terra-800 font-display text-xs font-black text-amber-brand">4</span>
            <span><strong>Acerte em sequência</strong> para subir o combo (até ×2), ganhe XP, suba de nível e bata o seu recorde.</span>
          </li>
        </ol>
        <p className="mt-3 border-t border-terra-800/10 pt-3 text-xs leading-relaxed text-stone-500">
          Os golpes do jogo são educativos: ensinam a RECONHECER, não a aplicar. Os links aparecem como texto
          e nunca são clicáveis. O jogo roda inteiro no navegador — nada é enviado para servidor nenhum.
        </p>
      </section>

      <footer className="mt-6 text-center text-xs text-stone-500">
        <p>
          Phishing Sim — jogo educativo de treino anti-golpe. Complementa o{' '}
          <strong>checa-golpe</strong> (o protetor): este é o treino.
        </p>
        <p className="mt-1">Feito com IA Aplicada e Cybersecurity em mente — 100% local, grátis, sem conta.</p>
      </footer>
    </div>
  );
}
