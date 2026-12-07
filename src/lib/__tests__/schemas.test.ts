import { describe, expect, it } from 'vitest';
import { confidenceSchema, gameCaseSchema } from '../../lib/schemas';

describe('schemas — validação de entrada (A9)', () => {
  it('caso válido passa; caso com sinal faltando (golpe com 1 sinal) falha', () => {
    const base = {
      id: 'teste-1',
      channel: 'whatsapp',
      sender: 'Teste',
      senderDetail: 'teste',
      body: 'Mensagem.',
      isScam: true,
      category: 'urgencia',
      difficulty: 'facil',
      signals: [
        { label: 'Sinal 1', detail: 'Detalhe.' },
        { label: 'Sinal 2', detail: 'Detalhe.' },
      ],
      tip: 'Dica.',
      source: 'Teste.',
    };
    expect(gameCaseSchema.safeParse(base).success).toBe(true);
    expect(
      gameCaseSchema.safeParse({ ...base, signals: [base.signals[0]] }).success,
    ).toBe(false);
  });

  it('e-mail sem assunto falha; WhatsApp com assunto falha', () => {
    const base = {
      id: 'teste-2',
      channel: 'email',
      sender: 'Teste',
      senderDetail: 'teste@exemplo.com',
      body: 'Mensagem.',
      isScam: false,
      category: 'legitimo',
      difficulty: 'facil',
      signals: [{ label: 'Sinal', detail: 'Detalhe.' }],
      tip: 'Dica.',
      source: 'Teste.',
    };
    expect(gameCaseSchema.safeParse({ ...base, subject: 'Assunto' }).success).toBe(true);
    expect(gameCaseSchema.safeParse(base).success).toBe(false);
    expect(
      gameCaseSchema.safeParse({ ...base, channel: 'whatsapp', subject: 'Assunto' }).success,
    ).toBe(false);
  });

  it('id fora do formato (maiúscula, espaço, acento) falha', () => {
    const base = {
      id: 'Teste 1',
      channel: 'sms',
      sender: 'Teste',
      senderDetail: 'teste',
      body: 'Mensagem.',
      isScam: true,
      category: 'urgencia',
      difficulty: 'facil',
      signals: [
        { label: 'Sinal 1', detail: 'Detalhe.' },
        { label: 'Sinal 2', detail: 'Detalhe.' },
      ],
      tip: 'Dica.',
      source: 'Teste.',
    };
    expect(gameCaseSchema.safeParse(base).success).toBe(false);
  });

  it('confiança só aceita os 3 valores conhecidos', () => {
    expect(confidenceSchema.safeParse('certeza').success).toBe(true);
    expect(confidenceSchema.safeParse('talvez').success).toBe(false);
  });
});
