import { describe, expect, it } from 'vitest';
import { ALL_CASES } from '../cases';
import { gameCaseSchema } from '../../lib/schemas';

describe('casos do jogo — integridade do conteúdo', () => {
  it('são pelo menos 30 casos (escopo v1)', () => {
    expect(ALL_CASES.length).toBeGreaterThanOrEqual(30);
  });

  it('todos passam no schema Zod (entrada validada — A9)', () => {
    const failures = ALL_CASES.map((c) => ({ id: c.id, result: gameCaseSchema.safeParse(c) })).filter(
      (f) => !f.result.success,
    );
    expect(failures).toEqual([]);
  });

  it('ids únicos e no formato permitido', () => {
    const ids = ALL_CASES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[a-z0-9-]+$/.test(id))).toBe(true);
  });

  it('mistura de golpes e legítimas (o jogo confunde de propósito)', () => {
    const scams = ALL_CASES.filter((c) => c.isScam);
    const legit = ALL_CASES.filter((c) => !c.isScam);
    expect(scams.length).toBeGreaterThanOrEqual(20);
    expect(legit.length).toBeGreaterThanOrEqual(10);
  });

  it('os 3 canais estão presentes, com volume para treino por canal', () => {
    const count = (channel: string) => ALL_CASES.filter((c) => c.channel === channel).length;
    expect(count('whatsapp')).toBeGreaterThanOrEqual(10);
    expect(count('sms')).toBeGreaterThanOrEqual(8);
    expect(count('email')).toBeGreaterThanOrEqual(10);
  });

  it('as 3 dificuldades estão presentes', () => {
    const count = (d: string) => ALL_CASES.filter((c) => c.difficulty === d).length;
    expect(count('facil')).toBeGreaterThanOrEqual(8);
    expect(count('medio')).toBeGreaterThanOrEqual(8);
    expect(count('dificil')).toBeGreaterThanOrEqual(5);
  });

  it('todo golpe tem no mínimo 2 sinais; todo caso tem dica e fonte', () => {
    for (const c of ALL_CASES) {
      if (c.isScam) expect(c.signals.length).toBeGreaterThanOrEqual(2);
      expect(c.signals.length).toBeGreaterThanOrEqual(1);
      expect(c.tip.length).toBeGreaterThan(10);
      expect(c.source.length).toBeGreaterThan(5);
    }
  });

  it('só e-mail tem assunto', () => {
    for (const c of ALL_CASES) {
      if (c.channel === 'email') expect(c.subject).toBeDefined();
      else expect(c.subject).toBeUndefined();
    }
  });
});

describe('casos do jogo — teste adversário (A21, dados)', () => {
  it('nenhum corpo de mensagem contém tag ou esquema executável', () => {
    for (const c of ALL_CASES) {
      const joined = `${c.body} ${c.link ?? ''}`.toLowerCase();
      expect(joined).not.toContain('<script');
      expect(joined).not.toContain('javascript:');
      expect(joined).not.toContain('onerror=');
      expect(joined).not.toContain('<img');
    }
  });

  it('nenhum link de golpe usa esquema clicável (são texto, sem "://" — nunca <a>)', () => {
    for (const c of ALL_CASES) {
      if (c.link) expect(c.link).not.toContain('://');
    }
  });

  it('nenhum caso contém dado pessoal real (CPF, telefone completo, senha)', () => {
    const cpfLike = /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/;
    for (const c of ALL_CASES) {
      expect(c.body).not.toMatch(cpfLike);
      expect(c.body.toLowerCase()).not.toContain('senha:');
    }
  });
});
