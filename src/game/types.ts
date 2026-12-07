// Tipos centrais do Phishing Sim.
//
// Decisão de desenho: os casos são DADOS versionados (não código de regra) —
// cada caso carrega a própria explicação. O motor de pontuação é puro e
// testável; a interface só renderiza o estado que o motor devolve.

export type Channel = 'whatsapp' | 'sms' | 'email';

export type Difficulty = 'facil' | 'medio' | 'dificil';

/** Confiança declarada pelo jogador ao responder (opcional, afeta pontos). */
export type Confidence = 'certeza' | 'acho' | 'chute';

export type Category =
  | 'urgencia'
  | 'premio'
  | 'entrega'
  | 'banco'
  | 'boleto'
  | 'suporte'
  | 'emprego'
  | 'beneficio'
  | 'familiar'
  | 'servico'
  | 'legitimo';

export interface Signal {
  /** Nome curto do sinal (ex.: "Urgência artificial"). */
  label: string;
  /** Explicação em linguagem simples, sem jargão. */
  detail: string;
}

export interface GameCase {
  /** Identificador estável e único (ex.: "wa-tim-cpf"). */
  id: string;
  channel: Channel;
  /** Quem aparece como remetente na mensagem. */
  sender: string;
  /** Detalhe do remetente (ex.: "número desconhecido", "conta oficial verificada"). */
  senderDetail: string;
  /** Assunto (só para e-mail). */
  subject?: string;
  /** Corpo da mensagem, como o jogador a receberia. Links são TEXTO — nunca <a>. */
  body: string;
  /** O link que aparece na mensagem, quando houver (texto, nunca clicável). */
  link?: string;
  isScam: boolean;
  category: Category;
  difficulty: Difficulty;
  /** Por que é golpe — ou por que é legítimo. Golpe: no mínimo 2 sinais. */
  signals: Signal[];
  /** O que fazer (ou o que NÃO fazer) na vida real. */
  tip: string;
  /** Origem do caso, para honestidade editorial. */
  source: string;
}

export interface Answer {
  caseId: string;
  /** O que o jogador respondeu. */
  saidScam: boolean;
  correct: boolean;
  confidence: Confidence;
  /** Pontos ganhos nesta rodada (0 se errou). */
  points: number;
  /** Tempo de resposta em milissegundos. */
  timeMs: number;
  channel: Channel;
  category: Category;
  difficulty: Difficulty;
}

export interface GameResult {
  totalScore: number;
  correctCount: number;
  totalRounds: number;
  bestCombo: number;
  accuracy: number;
  /** Nota final: S / A / B / C / D. */
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  /** Canal mais fraco do jogador nesta partida (para o treino direcionado). */
  weakestChannel: Channel | null;
  /** Categoria mais fraca nesta partida. */
  weakestCategory: Category | null;
  answers: Answer[];
  xpEarned: number;
}

export interface Level {
  name: string;
  minXp: number;
  description: string;
}

/** Níveis de progressão (XP acumulado em todas as partidas). */
export const LEVELS: Level[] = [
  { name: 'Aprendiz do Olho', minXp: 0, description: 'Começando a desconfiar de tudo — e é assim que se começa.' },
  { name: 'Detetive de Mensagens', minXp: 500, description: 'Já percebe urgência falsa e remetente estranho de longe.' },
  { name: 'Caçador de Golpes', minXp: 1500, description: 'Link suspeito não passa mais. O golpe bate e volta.' },
  { name: 'Sentinela Digital', minXp: 3000, description: 'Você protege a si e a quem está ao redor.' },
  { name: 'Lenda Anti-Golpe', minXp: 6000, description: 'O golpe nem tenta mais com você. Ensine os outros.' },
];

export const CHANNEL_LABEL: Record<Channel, string> = {
  whatsapp: 'WhatsApp',
  sms: 'SMS',
  email: 'E-mail',
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

export const CATEGORY_LABEL: Record<Category, string> = {
  urgencia: 'Urgência falsa',
  premio: 'Prêmio falso',
  entrega: 'Entrega falsa',
  banco: 'Falso banco',
  boleto: 'Boleto falso',
  suporte: 'Falso suporte',
  emprego: 'Emprego falso',
  beneficio: 'Benefício falso',
  familiar: 'Falso parente',
  servico: 'Falso serviço',
  legitimo: 'Mensagem legítima',
};

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  certeza: 'Tenho certeza',
  acho: 'Acho que sim',
  chute: 'Foi no chute',
};
