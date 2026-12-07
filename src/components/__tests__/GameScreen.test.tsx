import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { GameScreen } from '../GameScreen';
import { ALL_CASES } from '../../game/cases';
import type { GameCase, GameResult } from '../../game/types';

function twoCases(): GameCase[] {
  const scam = ALL_CASES.find((c) => c.id === 'wa-tim-cpf');
  const legit = ALL_CASES.find((c) => c.id === 'wa-banco-compra');
  if (!scam || !legit) throw new Error('casos de teste não encontrados');
  return [scam, legit];
}

describe('GameScreen — fluxo completo de uma partida', () => {
  it('responde, vê a explicação com os sinais, avança e termina a partida', () => {
    const onFinish = vi.fn<(result: GameResult) => void>();
    const onExit = vi.fn();
    const { getByText, getByRole } = render(
      <GameScreen deck={twoCases()} title="Teste" onFinish={onFinish} onExit={onExit} />,
    );

    // Rodada 1: o golpe da TIM aparece com o visual do WhatsApp.
    expect(getByText(/Seu CPF será bloqueado/)).toBeInTheDocument();
    expect(getByText('WhatsApp')).toBeInTheDocument();

    // Responde "É golpe" com a confiança padrão ("Acho que sim").
    fireEvent.click(getByRole('button', { name: /É GOLPE/ }));

    // A explicação aparece: acerto + os sinais do golpe + o que fazer.
    expect(getByText(/Você acertou!/)).toBeInTheDocument();
    expect(getByText('Urgência artificial')).toBeInTheDocument();
    expect(getByText('O link não é da TIM')).toBeInTheDocument();
    expect(getByText(/Na vida real/)).toBeInTheDocument();
    expect(getByText(/\+.*pontos/)).toBeInTheDocument();

    // Avança para a rodada 2 (mensagem legítima do banco).
    fireEvent.click(getByRole('button', { name: /Próxima mensagem/ }));
    expect(getByText(/Compra aprovada/)).toBeInTheDocument();

    // Erra de propósito: diz que é golpe numa mensagem legítima.
    fireEvent.click(getByRole('button', { name: /É GOLPE/ }));
    expect(getByText(/Era LEGÍTIMO/)).toBeInTheDocument();

    // Termina a partida: onFinish recebe o resultado consolidado.
    fireEvent.click(getByRole('button', { name: /Ver resultado/ }));
    expect(onFinish).toHaveBeenCalledTimes(1);
    const result = onFinish.mock.calls[0][0] as GameResult;
    expect(result.totalRounds).toBe(2);
    expect(result.correctCount).toBe(1);
    expect(result.accuracy).toBe(0.5);
    expect(result.grade).toBe('C');
    expect(result.totalScore).toBeGreaterThan(0);
  });

  it('baralho vazio mostra erro com volta ao início (nunca tela branca)', () => {
    const onExit = vi.fn();
    const { getByText, getByRole } = render(
      <GameScreen deck={[]} title="Teste" onFinish={vi.fn()} onExit={onExit} />,
    );
    expect(getByText(/Não há casos nesta partida/)).toBeInTheDocument();
    fireEvent.click(getByRole('button', { name: /Voltar ao início/ }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it('confiança "Tenho certeza" vale mais pontos que "Foi no chute"', () => {
    const results: GameResult[] = [];
    const onFinish = (r: GameResult) => {
      results.push(r);
    };
    const { getByRole, unmount } = render(
      <GameScreen deck={[twoCases()[0]]} title="Teste" onFinish={onFinish} onExit={vi.fn()} />,
    );
    fireEvent.click(getByRole('button', { name: /Tenho certeza/ }));
    fireEvent.click(getByRole('button', { name: /É GOLPE/ }));
    fireEvent.click(getByRole('button', { name: /Ver resultado/ }));
    unmount();

    const { getByRole: getByRole2 } = render(
      <GameScreen deck={[twoCases()[0]]} title="Teste" onFinish={onFinish} onExit={vi.fn()} />,
    );
    fireEvent.click(getByRole2('button', { name: /Foi no chute/ }));
    fireEvent.click(getByRole2('button', { name: /É GOLPE/ }));
    fireEvent.click(getByRole2('button', { name: /Ver resultado/ }));

    expect(results).toHaveLength(2);
    expect(results[0].totalScore).toBeGreaterThan(results[1].totalScore);
  });
});
