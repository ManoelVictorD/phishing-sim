// Jornada de jogo automatizada de ponta a ponta (2026-12-23): o App
// inteiro, da tela inicial às 10 rodadas, resultado e recorde salvo
// no aparelho. Fecha a contradição da matriz, que declarava nenhum
// GAP aberto e mantinha a jornada como GAP na linha E2E/UI.
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../../App';
import { RECORDS_KEY } from '../../game/records';

describe('jornada E2E do jogo no App inteiro', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('joga as 10 rodadas, vê o resultado e salva o recorde', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Jogar/ }));

    let rodadas = 0;
    for (let passo = 0; passo < 40; passo += 1) {
      const golpe = screen.queryByRole('button', { name: /É GOLPE/ });
      if (golpe) {
        fireEvent.click(golpe);
        rodadas += 1;
        continue;
      }
      const proxima = screen.queryByRole('button', {
        name: /Próxima mensagem/,
      });
      if (proxima) {
        fireEvent.click(proxima);
        continue;
      }
      const resultado = screen.queryByRole('button', {
        name: /Ver resultado/,
      });
      if (resultado) {
        fireEvent.click(resultado);
        break;
      }
      break;
    }

    expect(rodadas).toBe(10);
    expect(screen.getByRole('button', { name: /Jogar de novo/ }))
      .toBeInTheDocument();
    expect(screen.getByText('pontos')).toBeInTheDocument();
    const salvo = localStorage.getItem(RECORDS_KEY);
    expect(salvo).not.toBeNull();
    const recordes = JSON.parse(salvo ?? '{}') as {
      gamesPlayed?: number;
      totalAnswered?: number;
    };
    expect(recordes.gamesPlayed).toBe(1);
    expect(recordes.totalAnswered).toBe(10);
  });

  it('recorde corrompido não quebra a abertura do jogo', () => {
    localStorage.setItem(RECORDS_KEY, '{"versao":99,"quebrado":true}');
    render(<App />);
    expect(screen.getByRole('button', { name: /Jogar/ })).toBeInTheDocument();
  });
});
