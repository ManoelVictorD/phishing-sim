import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MessageCard } from '../MessageCard';
import type { GameCase } from '../../game/types';

function adversarialCase(): GameCase {
  return {
    id: 'adv-1',
    channel: 'whatsapp',
    sender: '<img src=x onerror=alert(1)>',
    senderDetail: 'número desconhecido',
    body: 'Clique aqui: <script>alert("roubado")</script> javascript:alert(1)',
    link: 'golpe.site/<script>',
    isScam: true,
    category: 'urgencia',
    difficulty: 'facil',
    signals: [{ label: 'Sinal', detail: 'Detalhe.' }],
    tip: 'Dica.',
    source: 'Teste adversário.',
  };
}

describe('MessageCard — teste adversário (A21)', () => {
  it('conteúdo malicioso é exibido como TEXTO, nunca executado', () => {
    const { container, getByText } = render(<MessageCard gameCase={adversarialCase()} />);
    // Nenhum elemento <script> ou <img> é criado pelo conteúdo do caso.
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
    // O texto aparece literalmente (escapado pelo React).
    expect(getByText(/Clique aqui:/)).toBeInTheDocument();
    expect(getByText(/golpe\.site\/<script>/)).toBeInTheDocument();
  });

  it('o link do golpe nunca vira âncora clicável', () => {
    const { container } = render(<MessageCard gameCase={adversarialCase()} />);
    expect(container.querySelector('a')).toBeNull();
  });

  it('renderiza os 3 canais sem quebrar', () => {
    const base = adversarialCase();
    const sms: GameCase = { ...base, id: 'adv-2', channel: 'sms' };
    const email: GameCase = {
      ...base,
      id: 'adv-3',
      channel: 'email',
      subject: 'Assunto <b>teste</b>',
      senderDetail: 'remetente@exemplo.com',
    };
    expect(() => render(<MessageCard gameCase={sms} />)).not.toThrow();
    const { getByText } = render(<MessageCard gameCase={email} />);
    expect(getByText('Assunto <b>teste</b>')).toBeInTheDocument();
  });
});
