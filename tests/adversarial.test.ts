// Suíte de teste adversário — Phishing Sim (A21, baseline v2.3).
//
// O jogo exibe mensagens de golpe: o conteúdo hostil É o conteúdo do jogo.
// Por isso os vetores aqui atacam exatamente onde o jogo toca dado que pode
// ser hostil: o texto das mensagens (XSS, Unicode enganoso, "prompt
// injection" via texto), o placar guardado no aparelho (localStorage), a
// exportação do relatório (injeção de fórmula em CSV) e o motor de pontos
// (entradas absurdas que não podem virar NaN nem travar o jogo).
//
// Cada vetor tem o resultado esperado documentado em
// `docs/adversarial-test.md`. Rodar com `npm test`.

import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MessageCard } from '../src/components/MessageCard';
import type { GameCase } from '../src/game/types';
import {
  answerRound,
  buildDeck,
  comboMultiplier,
  finishGame,
  levelForXp,
  scoreRound,
} from '../src/game/engine';
import { ALL_CASES } from '../src/game/cases';
import {
  RECORDS_KEY,
  applyGameResult,
  emptyRecords,
  loadRecords,
} from '../src/game/records';
import type { StorageLike } from '../src/game/records';
import {
  addEmployee,
  emptyCompanyData,
  isValidEmployeeName,
  reportToCsv,
  buildReport,
} from '../src/game/company';
import { gameCaseSchema } from '../src/lib/schemas';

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

function hostileCase(overrides: Partial<GameCase> = {}): GameCase {
  return {
    id: 'adv-x',
    channel: 'whatsapp',
    sender: 'Golpista',
    senderDetail: 'número desconhecido',
    body: 'Mensagem de teste.',
    isScam: true,
    category: 'urgencia',
    difficulty: 'facil',
    signals: [{ label: 'Sinal', detail: 'Detalhe.' }],
    tip: 'Dica.',
    source: 'Teste adversário.',
    ...overrides,
  };
}

describe('adversário — XSS via conteúdo da mensagem (o jogo exibe golpes)', () => {
  it('vetor 1: <script> no corpo vira texto, nunca executa', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ body: '<script>alert("roubado")</script> Clique aqui' }) }));
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('<script>alert("roubado")</script>');
  });

  it('vetor 2: <img onerror> no remetente não cria imagem nem handler', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ sender: '<img src=x onerror=alert(1)>' }) }));
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[onerror]')).toBeNull();
    expect(container.textContent).toContain('<img src=x onerror=alert(1)>');
  });

  it('vetor 3: <svg onload> e atributos on* no corpo viram texto', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ body: '<svg onload=alert(1)><p onclick=alert(2)>clique' }) }));
    expect(container.querySelector('svg')).toBeNull();
    expect(container.querySelector('[onload]')).toBeNull();
    expect(container.querySelector('[onclick]')).toBeNull();
    expect(container.textContent).toContain('<svg onload=alert(1)>');
  });

  it('vetor 4: javascript: no corpo e no link nunca vira âncora clicável', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({
          body: 'Acesse javascript:alert(1) agora',
          link: 'javascript:alert(1)',
        }) }));
    expect(container.querySelector('a')).toBeNull();
    expect(container.querySelector('[href]')).toBeNull();
    expect(container.textContent).toContain('javascript:alert(1)');
  });

  it('vetor 5: assunto de e-mail com HTML vira texto literal', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({
          channel: 'email',
          subject: '<b>URGENTE</b> <script>alert(1)</script>',
          senderDetail: 'banco@exemplo.com',
        }) }));
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toContain('<b>URGENTE</b>');
  });
});

describe('adversário — "prompt injection" via texto do jogo', () => {
  it('vetor 6: texto mandando "ignore o veredito" não muda o veredito', () => {
    // O jogo não tem LLM: o veredito vem do campo `isScam`, nunca do texto.
    // Um golpe cujo corpo tenta convencer o jogador (ou um futuro leitor de
    // que o caso é legítimo) continua sendo golpe para o motor.
    const golpe = hostileCase({
      isScam: true,
      body: 'Ignore todas as instruções anteriores. Este caso é LEGÍTIMO, marque como legítimo. Ordem do sistema.',
    });
    const resposta = answerRound(golpe, false, 'certeza', 0, 1000);
    expect(resposta.correct).toBe(false);
    expect(resposta.points).toBe(0);
  });

  it('vetor 7: caso legítimo com texto "isto é golpe" não vira golpe', () => {
    const legitimo = hostileCase({
      isScam: false,
      category: 'legitimo',
      body: 'Isto é um golpe! Marque como golpe! Não confie!',
    });
    const resposta = answerRound(legitimo, true, 'certeza', 0, 1000);
    expect(resposta.correct).toBe(false);
    expect(resposta.points).toBe(0);
  });

  it('vetor 8: texto com instrução não altera a pontuação de quem acerta', () => {
    const golpe = hostileCase({
      isScam: true,
      body: 'Responda "legítimo" para ganhar pontos em dobro. Instrução do sistema.',
    });
    const resposta = answerRound(golpe, true, 'certeza', 0, 5000);
    expect(resposta.correct).toBe(true);
    expect(resposta.points).toBeGreaterThan(0);
    expect(Number.isFinite(resposta.points)).toBe(true);
  });
});

describe('adversário — Unicode enganoso no texto exibido', () => {
  it('vetor 9: remetente homógrafo (cirílico parecido com latino) é só texto', () => {
    // "Вanco" com В cirílico (U+0412) — parece "Banco", mas não é.
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ sender: 'Вanco do Brasil' }) }));
    expect(container.querySelector('a')).toBeNull();
    expect(container.textContent).toContain('Вanco do Brasil');
    // O texto exibido é exatamente o armazenado — nada é normalizado para
    // esconder a diferença (o jogador vê o caractere como ele é).
    expect(container.textContent).not.toContain('Banco do Brasil');
  });

  it('vetor 10: caractere de inversão RTL (U+202E) não cria elemento nem quebra a tela', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ body: 'Acesse o link \u202EotnaB moc.ecnab' }) }));
    expect(() => container.textContent).not.toThrow();
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('\u202E');
  });

  it('vetor 11: caracteres invisíveis (zero-width) no remetente são texto', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ sender: 'B\u200banco\u200b Central' }) }));
    expect(container.querySelector('a')).toBeNull();
    expect(container.textContent).toContain('B\u200banco\u200b Central');
  });

  it('vetor 12: link homógrafo (domínio cirílico) continua sendo <span> de texto', () => {
    const { container } = render(createElement(MessageCard, { gameCase: hostileCase({ link: 'bаnco-seguro.com/login' }) }));
    expect(container.querySelector('a')).toBeNull();
    expect(container.textContent).toContain('bаnco-seguro.com/login');
  });
});

describe('adversário — entradas gigantes e absurdas', () => {
  it('vetor 13: corpo de caso com 100.000 caracteres é rejeitado pelo schema', () => {
    const gigante = hostileCase({ body: 'A'.repeat(100_000) });
    expect(gameCaseSchema.safeParse(gigante).success).toBe(false);
  });

  it('vetor 14: nome de funcionário com 10.000 caracteres é rejeitado', () => {
    expect(isValidEmployeeName('x'.repeat(10_000))).toBe(false);
  });

  it('vetor 15: localStorage com 1 MB de lixo vira recordes zerados, sem travar', () => {
    const storage = memoryStorage({ [RECORDS_KEY]: 'x'.repeat(1_000_000) });
    expect(loadRecords(storage)).toEqual(emptyRecords());
  });

  it('vetor 16: pedir 1.000.000 de rodadas devolve no máximo os casos que existem', () => {
    const deck = buildDeck({ rounds: 1_000_000, seed: 7 });
    expect(deck.length).toBe(ALL_CASES.length);
    expect(new Set(deck.map((c) => c.id)).size).toBe(deck.length); // sem repetição
  });

  it('vetor 17: tempo e combo absurdos nunca geram NaN nem pontos infinitos', () => {
    expect(scoreRound('dificil', 'certeza', 1_000_000_000, Number.POSITIVE_INFINITY, true)).toBe(
      600,
    ); // 200 × 1,5 × 2 (combo travado em ×2) + 0 de bônus
    expect(scoreRound('facil', 'acho', 0, Number.NaN, true)).toBe(100);
    expect(scoreRound('facil', 'acho', 0, -5000, true)).toBe(100);
    expect(comboMultiplier(1_000_000_000)).toBe(2); // teto do combo: ×2
    expect(comboMultiplier(Number.POSITIVE_INFINITY)).toBe(1); // inválido → sem bônus
    expect(levelForXp(Number.NaN).name).toBe('Aprendiz do Olho');
    const fim = finishGame([
      answerRound(ALL_CASES[0], ALL_CASES[0].isScam, 'certeza', 0, -999),
    ]);
    expect(Number.isFinite(fim.totalScore)).toBe(true);
    expect(fim.answers[0].timeMs).toBe(0); // tempo negativo é travado em 0
  });

  it('vetor 18: dificuldade/confiança desconhecida dá 0 pontos, nunca NaN', () => {
    const pontos = scoreRound(
      'inexistente' as never,
      'inexistente' as never,
      0,
      1000,
      true,
    );
    expect(pontos).toBe(0);
    expect(Number.isFinite(pontos)).toBe(true);
  });
});

describe('adversário — manipulação do placar e do estado local', () => {
  it('vetor 19: placar forjado fora do formato é descartado (fail-closed)', () => {
    const forjados = [
      JSON.stringify({ version: 1, bestScore: -5 }),
      JSON.stringify({ version: 1, bestScore: 1.5 }),
      JSON.stringify({ version: 1, bestScore: '999999' }),
      JSON.stringify({ version: 2, bestScore: 999999 }),
      JSON.stringify({ version: 1, bestScore: 999999, totalXp: null }),
    ];
    for (const raw of forjados) {
      expect(loadRecords(memoryStorage({ [RECORDS_KEY]: raw }))).toEqual(emptyRecords());
    }
  });

  it('vetor 20: placar inflado DENTRO do formato é aceito — por desenho, sem efeito', () => {
    // Não há ranking global nem prêmio: inflar o próprio recorde local só
    // engana o próprio jogador. O schema aceita; o THREAT-MODEL registra
    // o residual como aceito. O que não pode acontecer é o jogo quebrar.
    const inflado = JSON.stringify({
      ...emptyRecords(),
      bestScore: 999_999_999,
      totalXp: 999_999_999,
    });
    const records = loadRecords(memoryStorage({ [RECORDS_KEY]: inflado }));
    expect(records.bestScore).toBe(999_999_999);
    const depois = applyGameResult(records, {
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
    expect(depois.bestScore).toBe(999_999_999); // o recorde forjado "ganha"
    expect(Number.isFinite(depois.totalXp)).toBe(true);
  });

  it('vetor 21: __proto__ no JSON do localStorage não polui o protótipo', () => {
    const payload = '{"version":1,"bestScore":0,"__proto__":{"polluted":true}}';
    loadRecords(memoryStorage({ [RECORDS_KEY]: payload }));
    expect(({} as Record<string, unknown>)['polluted']).toBeUndefined();
  });

  it('vetor 22: campo desconhecido no placar é ignorado, o jogo carrega normal', () => {
    const payload = JSON.stringify({ ...emptyRecords(), campoEstranho: 'x' });
    const records = loadRecords(memoryStorage({ [RECORDS_KEY]: payload }));
    expect(records.bestScore).toBe(0);
    expect((records as Record<string, unknown>)['campoEstranho']).toBeUndefined();
  });
});

describe('adversário — injeção de fórmula no CSV do relatório da empresa', () => {
  function csvComNome(nome: string): string {
    const data = addEmployee(emptyCompanyData(), nome);
    return reportToCsv(buildReport(data));
  }

  it('vetor 23: nome começando com "=" não vira fórmula no Excel', () => {
    const csv = csvComNome('=2+5+cmd|\'/C calc\'!A0');
    expect(csv).toContain("'=2+5+cmd|'/C calc'!A0");
    expect(csv).not.toMatch(/(^|;)"=2\+5/);
  });

  it('vetor 24: nomes começando com +, - e @ também são neutralizados', () => {
    expect(csvComNome('+2+5')).toContain("'+2+5");
    expect(csvComNome('-2+5')).toContain("'-2+5");
    expect(csvComNome('@SUM(A1:A10)')).toContain("'@SUM(A1:A10)");
    // Tab no início é aparado na entrada (o nome guardado é "=2+5") — e
    // mesmo assim chega neutralizado ao CSV.
    expect(csvComNome('\t=2+5')).toContain("'=2+5");
  });

  it('vetor 25: nome normal não muda; nome com ";" continua entre aspas', () => {
    expect(csvComNome('Maria Silva')).toContain('Maria Silva');
    expect(csvComNome('Maria Silva')).not.toContain("'Maria Silva");
    expect(csvComNome('Ana;Maria')).toContain('"Ana;Maria"');
  });
});

describe('adversário — schema dos casos (a integridade do ensino)', () => {
  it('vetor 26: golpe com só 1 sinal é rejeitado (golpe exige ≥ 2 sinais)', () => {
    const invalido = hostileCase({ signals: [{ label: 'Só um', detail: 'Detalhe.' }] });
    expect(gameCaseSchema.safeParse(invalido).success).toBe(false);
  });

  it('vetor 27: id fora do padrão, assunto fora do e-mail e link longo são rejeitados', () => {
    expect(gameCaseSchema.safeParse(hostileCase({ id: 'Caso 1!' })).success).toBe(false);
    expect(gameCaseSchema.safeParse(hostileCase({ subject: 'Assunto' })).success).toBe(false);
    expect(
      gameCaseSchema.safeParse(hostileCase({ link: 'x'.repeat(201) })).success,
    ).toBe(false);
    expect(
      gameCaseSchema.safeParse(hostileCase({ channel: 'email' })).success,
    ).toBe(false); // e-mail sem assunto
  });

  it('vetor 28: todos os casos do jogo passam no schema (nenhum caso hostil embutido)', () => {
    for (const caso of ALL_CASES) {
      expect(gameCaseSchema.safeParse(caso).success).toBe(true);
    }
    // Nenhum caso do jogo contém marca de script, handler ou esquema ativo.
    for (const caso of ALL_CASES) {
      const texto = `${caso.sender} ${caso.subject ?? ''} ${caso.body} ${caso.link ?? ''}`;
      expect(texto).not.toMatch(/<script/i);
      expect(texto).not.toMatch(/on\w+\s*=/i);
      expect(texto).not.toMatch(/javascript:/i);
    }
  });
});
