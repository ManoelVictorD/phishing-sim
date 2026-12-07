// Schemas Zod — validação de entrada (A9).
//
// Todo dado que entra no jogo (os casos embutidos, os recordes do
// localStorage, o nome de funcionário) passa por um schema antes de ser
// usado. Dado que não passa no schema é descartado (fail-closed), nunca
// executado e nunca renderizado como HTML.

import { z } from 'zod';

export const channelSchema = z.enum(['whatsapp', 'sms', 'email']);
export const difficultySchema = z.enum(['facil', 'medio', 'dificil']);
export const confidenceSchema = z.enum(['certeza', 'acho', 'chute']);
export const categorySchema = z.enum([
  'urgencia',
  'premio',
  'entrega',
  'banco',
  'boleto',
  'suporte',
  'emprego',
  'beneficio',
  'familiar',
  'servico',
  'legitimo',
]);

export const signalSchema = z.object({
  label: z.string().min(1).max(80),
  detail: z.string().min(1).max(500),
});

export const gameCaseSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(60)
      .regex(/^[a-z0-9-]+$/, 'id só com letras minúsculas, números e hífen'),
    channel: channelSchema,
    sender: z.string().min(1).max(80),
    senderDetail: z.string().min(1).max(120),
    subject: z.string().min(1).max(140).optional(),
    body: z.string().min(1).max(2000),
    link: z.string().min(1).max(200).optional(),
    isScam: z.boolean(),
    category: categorySchema,
    difficulty: difficultySchema,
    signals: z.array(signalSchema).min(1).max(6),
    tip: z.string().min(1).max(500),
    source: z.string().min(1).max(200),
  })
  .refine((c) => (c.channel === 'email' ? c.subject !== undefined : c.subject === undefined), {
    message: 'só e-mail tem assunto',
  })
  .refine((c) => (c.isScam ? c.signals.length >= 2 : true), {
    message: 'golpe precisa de no mínimo 2 sinais',
  });

export type GameCaseInput = z.infer<typeof gameCaseSchema>;
