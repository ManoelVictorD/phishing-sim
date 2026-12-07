// Cartão da mensagem — a mensagem do jeito que ela chega no celular:
// WhatsApp (balão de chat), SMS (bolha simples) ou e-mail (cliente de
// e-mail). O visual do canal é parte do treino: o jogador aprende a olhar
// para o remetente e o link, não só para o texto.
//
// SEGURANÇA (A3/A5): o corpo e o link da mensagem são TEXTO — renderizados
// por interpolação do React (que escapa por padrão). O link NUNCA vira <a>:
// é um <span> com visual de link, sem href, sem clique. Um <script> no
// corpo da mensagem aparece como texto, nunca executa (teste em
// src/components/__tests__/MessageCard.test.tsx).
import { useRef } from 'react';
import type { GameCase } from '../game/types';
import { CHANNEL_LABEL } from '../game/types';
import { prefersReducedMotion } from '../lib/motion';

function ChannelPill({ gameCase }: { gameCase: GameCase }) {
  const colors: Record<string, string> = {
    whatsapp: 'bg-terra-800 text-cream',
    sms: 'bg-amber-brand text-terra-950',
    email: 'bg-terra-900 text-cream',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${colors[gameCase.channel]}`}
    >
      {CHANNEL_LABEL[gameCase.channel]}
    </span>
  );
}

/** O link da mensagem, como TEXTO — nunca clicável, nunca <a>. */
function LinkChip({ link }: { link: string }) {
  return (
    <span className="mt-2 block break-all rounded-lg border border-terra-800/30 bg-cream-2 px-2.5 py-1.5 text-sm font-medium text-terra-800 underline decoration-terra-800/50 underline-offset-2">
      {link}
      <span className="ml-2 rounded bg-terra-800 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream no-underline">
        link
      </span>
    </span>
  );
}

export function MessageCard({ gameCase }: { gameCase: GameCase }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };
  const onPointerLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = '';
  };

  if (gameCase.channel === 'email') {
    return (
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="tilt-card anim-rise overflow-hidden rounded-2xl border-2 border-terra-800/20 bg-white shadow-[0_18px_50px_-12px_rgba(67,20,7,0.45)]"
      >
        <div className="flex items-center justify-between gap-2 border-b border-terra-800/10 bg-cream px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-800 text-lg font-black text-amber-brand"
            >
              {gameCase.sender.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold text-terra-900">{gameCase.sender}</p>
              <p className="truncate text-xs text-stone-500">{gameCase.senderDetail}</p>
            </div>
          </div>
          <ChannelPill gameCase={gameCase} />
        </div>
        <div className="px-4 py-3 sm:px-5">
          <p className="font-display text-lg font-bold leading-snug text-terra-900">{gameCase.subject}</p>
          <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-stone-800">{gameCase.body}</p>
          {gameCase.link ? <LinkChip link={gameCase.link} /> : null}
          <p className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-400">
            E-mail recebido agora · Caixa de entrada
          </p>
        </div>
      </div>
    );
  }

  if (gameCase.channel === 'sms') {
    return (
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="tilt-card anim-rise overflow-hidden rounded-2xl border-2 border-terra-800/20 bg-white shadow-[0_18px_50px_-12px_rgba(67,20,7,0.45)]"
      >
        <div className="flex items-center justify-between gap-2 border-b border-terra-800/10 bg-cream px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-brand text-lg font-black text-terra-950"
            >
              ✉
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold text-terra-900">{gameCase.sender}</p>
              <p className="truncate text-xs text-stone-500">{gameCase.senderDetail}</p>
            </div>
          </div>
          <ChannelPill gameCase={gameCase} />
        </div>
        <div className="dot-grid bg-cream px-4 py-5">
          <div className="bubble-tail max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-stone-800">{gameCase.body}</p>
            {gameCase.link ? <LinkChip link={gameCase.link} /> : null}
            <p className="mt-2 text-right text-[11px] text-stone-400">agora</p>
          </div>
        </div>
      </div>
    );
  }

  // WhatsApp
  return (
    <div
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="tilt-card anim-rise overflow-hidden rounded-2xl border-2 border-terra-800/20 bg-white shadow-[0_18px_50px_-12px_rgba(67,20,7,0.45)]"
    >
      <div className="flex items-center justify-between gap-2 bg-terra-900 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-brand text-lg font-black text-terra-950"
          >
            {gameCase.sender.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-base font-bold text-cream">{gameCase.sender}</p>
            <p className="truncate text-xs text-cream/70">{gameCase.senderDetail}</p>
          </div>
        </div>
        <ChannelPill gameCase={gameCase} />
      </div>
      <div className="dot-grid bg-cream px-4 py-5">
        <div className="bubble-tail max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
          <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-stone-800">{gameCase.body}</p>
          {gameCase.link ? <LinkChip link={gameCase.link} /> : null}
          <p className="mt-2 text-right text-[11px] text-stone-400">14:32 ✓✓</p>
        </div>
        <p className="mt-3 text-center text-[11px] text-stone-400">
          As mensagens são criptografadas de ponta a ponta — mas isso não prova que o remetente é quem diz ser.
        </p>
      </div>
    </div>
  );
}
