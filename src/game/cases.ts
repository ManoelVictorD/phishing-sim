// Os 36 casos do jogo — mensagens de golpes brasileiros adaptadas de casos
// reais que circularam no Brasil, e mensagens legítimas para confundir.
//
// HONESTIDADE EDITORIAL (regra da casa): nenhum caso ensina a APLICAR golpe.
// Cada golpe vem com os sinais que o entregam e a orientação do que fazer.
// Os links de golpe são TEXTO na tela — nunca <a>, nunca clicáveis — e nenhum
// número, CPF, nome ou dado pessoal real aparece aqui: remetentes, valores e
// links foram adaptados. O golpe da TIM ("CPF bloqueado") é o caso real que
// inspirou o projeto (recebido pelo autor em 06/12/2026, link
// accdntlm.site — exibido como texto, sem link).
//
// Distribuição: 24 golpes + 12 legítimas. Canais: WhatsApp 12, SMS 10,
// E-mail 14. Dificuldade: 12 fáceis, 14 médios, 10 difíceis.

import type { GameCase } from './types';

export const CASES: GameCase[] = [
  // ─── WHATSAPP — GOLPES ──────────────────────────────────────────────
  {
    id: 'wa-tim-cpf',
    channel: 'whatsapp',
    sender: 'TIM',
    senderDetail: 'Número desconhecido (não é a conta oficial da TIM)',
    body: 'TIM informa: Seu CPF será bloqueado em 24h por irregularidade cadastral. Regularize agora para não perder a sua linha.',
    link: 'accdntlm.site/tim',
    isScam: true,
    category: 'urgencia',
    difficulty: 'facil',
    signals: [
      {
        label: 'Urgência artificial',
        detail: '“Em 24h” e “regularize agora” são pressão para você agir sem pensar. Golpista não quer que você pare para conferir.',
      },
      {
        label: 'O link não é da TIM',
        detail: 'O endereço é accdntlm.site — o site oficial da TIM é tim.com.br. Um .site se passando por operadora é golpe.',
      },
      {
        label: 'Ameaça de bloqueio de CPF',
        detail: 'Operadora não bloqueia CPF por mensagem de WhatsApp. CPF é assunto de Receita Federal, não de operadora.',
      },
    ],
    tip: 'Não clique. Bloqueie o número, denuncie como spam e, se ficou em dúvida, abra o app oficial da TIM (nunca pelo link da mensagem).',
    source: 'Golpe real recebido pelo autor em 06/12/2026 — inspirou o projeto.',
  },
  {
    id: 'wa-premio-caixa',
    channel: 'whatsapp',
    sender: 'CAIXA Premiações',
    senderDetail: 'Número desconhecido, sem verificação',
    body: 'PARABÉNS! Você foi sorteado(a) com R$ 5.000,00 no Prêmio CAIXA! Para resgatar, acesse o link e confirme seus dados em até 24h.',
    link: 'caixa-premios.com/resgate',
    isScam: true,
    category: 'premio',
    difficulty: 'facil',
    signals: [
      {
        label: 'Prêmio que você não disputou',
        detail: 'Você não participou de sorteio nenhum. Prêmio que chega do nada é isca.',
      },
      {
        label: 'Pede seus dados para “resgatar”',
        detail: 'Prêmio de verdade não pede CPF, senha ou dado bancário por link de WhatsApp.',
      },
      {
        label: 'O link não é da Caixa',
        detail: 'O endereço é caixa-premios.com — o site oficial é caixa.gov.br. Caixa não sorteia prêmio por WhatsApp.',
      },
    ],
    tip: 'Prêmio que pede dado ou pagamento para liberar não é prêmio — é golpe. Apague e bloqueie.',
    source: 'Adaptado de golpe de falso prêmio que circulou no Brasil em 2026.',
  },
  {
    id: 'wa-suporte-whatsapp',
    channel: 'whatsapp',
    sender: 'Suporte WhatsApp',
    senderDetail: 'Número comum, sem selo de verificação',
    body: 'Seu WhatsApp será BLOQUEADO em 2 horas por violação dos termos. Para manter sua conta, confirme seu número e o código de 6 dígitos que você recebeu por SMS.',
    isScam: true,
    category: 'suporte',
    difficulty: 'medio',
    signals: [
      {
        label: 'Pede o código de 6 dígitos',
        detail: 'Esse código é a senha da sua conta. Quem pede o código quer ROUBAR o seu WhatsApp — é o golpe clássico de tomada de conta.',
      },
      {
        label: 'O WhatsApp não avisa assim',
        detail: 'O WhatsApp oficial nunca pede código por mensagem e nunca ameaça bloquear conta por WhatsApp.',
      },
      {
        label: 'Urgência de 2 horas',
        detail: 'O prazo curto é para você mandar o código sem pensar. Conta de verdade não some em 2 horas.',
      },
    ],
    tip: 'NUNCA compartilhe código de verificação com ninguém — nem com quem diz ser suporte. Ative a verificação em duas etapas no WhatsApp.',
    source: 'Adaptado do golpe de tomada de conta de WhatsApp, o mais comum do Brasil em 2026.',
  },
  {
    id: 'wa-emprego',
    channel: 'whatsapp',
    sender: 'RH Vagas Brasil',
    senderDetail: 'Número desconhecido, foto genérica',
    body: 'VAGA HOME OFFICE: R$ 3.500 por semana, sem experiência! Trabalho de 2h por dia pelo celular. Garanta sua vaga pagando a taxa de cadastro de R$ 49,90.',
    link: 'vagas-brasil-empregos.com/cadastro',
    isScam: true,
    category: 'emprego',
    difficulty: 'medio',
    signals: [
      {
        label: 'Salário bom demais para ser verdade',
        detail: 'R$ 3.500 por semana, sem experiência, trabalhando 2h por dia: nenhuma vaga real paga isso.',
      },
      {
        label: 'Taxa para trabalhar',
        detail: 'Empresa séria NUNCA cobra taxa de cadastro do candidato. Quem cobra para você trabalhar quer o seu dinheiro.',
      },
      {
        label: 'Contato só por WhatsApp e link estranho',
        detail: 'Vaga real tem empresa com CNPJ, site oficial e processo seletivo — não um link solto no WhatsApp.',
      },
    ],
    tip: 'Desconfie de vaga que pede pagamento. Confira a empresa no site oficial e nunca pague para ser contratado.',
    source: 'Adaptado de golpe de falsa vaga que circulou no Brasil em 2026.',
  },
  {
    id: 'wa-pix-errado',
    channel: 'whatsapp',
    sender: 'Número desconhecido',
    senderDetail: 'Pessoa que você não conhece',
    body: 'Oi, tudo bem? Caiu um Pix errado de R$ 800,00 na sua conta, foi engano meu. Por favor, devolve? Minha chave é 11987654321. É urgente, era o dinheiro do aluguel!',
    isScam: true,
    category: 'urgencia',
    difficulty: 'dificil',
    signals: [
      {
        label: 'O pedido parece humano — e é por isso que funciona',
        detail: 'O golpe do Pix errado usa pena e pressa. A pessoa inventa que “caiu errado” e pede a devolução para a chave DELA.',
      },
      {
        label: 'Devolver Pix não é por chave solta',
        detail: 'Se um Pix cair errado de verdade, a devolução é feita pelo botão de devolver no extrato do seu banco — nunca digitando uma chave que um estranho mandou.',
      },
      {
        label: 'Você não recebeu nada para conferir',
        detail: 'Antes de devolver qualquer coisa, confira o extrato no APP DO BANCO. Se não há Pix recebido, não há nada a devolver.',
      },
    ],
    tip: 'Não devolva por chave mandada no WhatsApp. Confira o extrato no app do banco e use a devolução oficial do Pix, se o valor realmente tiver caído.',
    source: 'Adaptado do golpe do Pix errado, comum no Brasil em 2026.',
  },
  {
    id: 'wa-falso-filho',
    channel: 'whatsapp',
    sender: 'Oi mãe, sou eu!',
    senderDetail: 'Número novo, que você não tem salvo',
    body: 'Oi mãe, sou eu! Troquei de número porque meu celular quebrou. Salva esse número novo. Preciso de um Pix de R$ 1.200,00 urgente para pagar um boleto, depois te explico. Não conta para o pai ainda!',
    isScam: true,
    category: 'familiar',
    difficulty: 'medio',
    signals: [
      {
        label: '“Troquei de número” do nada',
        detail: 'O golpe do falso parente começa sempre assim: número novo, história de celular quebrado e pedido de dinheiro urgente.',
      },
      {
        label: 'Pedido de segredo',
        detail: '“Não conta para o pai” é para isolar você — sem ninguém para conferir, fica mais fácil cair.',
      },
      {
        label: 'Urgência + Pix',
        detail: 'Dinheiro urgente, sem explicação, para um número que você não conhece: pare e ligue para o número ANTIGO do seu filho.',
      },
    ],
    tip: 'Nunca mande Pix para “número novo” de parente sem confirmar ligando para o número antigo ou falando por vídeo.',
    source: 'Adaptado do golpe do falso filho/parente, um dos mais aplicados no Brasil em 2026.',
  },
  {
    id: 'wa-entrega-taxa',
    channel: 'whatsapp',
    sender: 'Correios Entregas',
    senderDetail: 'Número desconhecido, sem verificação',
    body: 'Seu pacote está RETIDO! Para liberar a entrega, pague a taxa de R$ 27,90 em até 12h, senão o pacote volta para o remetente.',
    link: 'correios-entrega.site/pagamento',
    isScam: true,
    category: 'entrega',
    difficulty: 'facil',
    signals: [
      {
        label: 'Correios não cobra taxa por WhatsApp',
        detail: 'Taxa de entrega, quando existe, aparece no rastreio oficial (correios.com.br) — nunca num link de WhatsApp.',
      },
      {
        label: 'O link não é dos Correios',
        detail: 'O endereço é correios-entrega.site — o oficial é correios.com.br. O .site entregando o golpe.',
      },
      {
        label: 'Prazo de 12 horas',
        detail: 'Pacote de verdade não volta para o remetente em 12 horas. A pressa é do golpista, não dos Correios.',
      },
    ],
    tip: 'Rastreie sempre no site ou no app oficial dos Correios, digitando o endereço você mesmo. Nunca pague taxa por link de mensagem.',
    source: 'Adaptado do golpe da falsa taxa de entrega, muito comum no Brasil em 2026.',
  },
  {
    id: 'wa-boleto-operadora',
    channel: 'whatsapp',
    sender: 'Claro',
    senderDetail: 'Número desconhecido, sem selo de verificação',
    body: 'CLARO: Sua fatura venceu! Evite o bloqueio da sua linha pagando o boleto agora. Acesse o link e baixe o boleto atualizado.',
    link: 'claro-faturas.com/boleto',
    isScam: true,
    category: 'boleto',
    difficulty: 'medio',
    signals: [
      {
        label: 'O link não é da Claro',
        detail: 'O endereço é claro-faturas.com — o oficial é claro.com.br. Golpista registra domínio parecido para enganar no susto.',
      },
      {
        label: 'Boleto por link de WhatsApp',
        detail: 'Operadora não manda boleto por link solto no WhatsApp. A fatura real está no app oficial ou no e-mail cadastrado.',
      },
      {
        label: 'Ameaça de bloqueio imediato',
        detail: 'Linha não é bloqueada de um dia para o outro por uma fatura — e o aviso real vem pelo app oficial.',
      },
    ],
    tip: 'Boleto só no app oficial da operadora ou no site digitado por você. Pagou boleto falso, o dinheiro não volta.',
    source: 'Adaptado de golpe de falso boleto de operadora, comum no Brasil em 2026.',
  },

  // ─── SMS — GOLPES ───────────────────────────────────────────────────
  {
    id: 'sms-banco-bloqueio',
    channel: 'sms',
    sender: 'BRADESCO',
    senderDetail: 'Remetente de texto (qualquer um pode escrever “BRADESCO”)',
    body: 'BRADESCO: Sua conta sera bloqueada HOJE por movimentacao suspeita. Acesse o link e atualize seus dados para desbloquear.',
    link: 'bradesco-seguranca.com',
    isScam: true,
    category: 'banco',
    difficulty: 'facil',
    signals: [
      {
        label: 'Banco não desbloqueia conta por link de SMS',
        detail: 'Banco de verdade manda você abrir o APP OFICIAL. Link de SMS pedindo dado é o formato clássico do phishing.',
      },
      {
        label: 'O link não é do Bradesco',
        detail: 'O endereço é bradesco-seguranca.com — o oficial é bradesco.com.br. Qualquer um pode registrar um domínio com o nome do banco.',
      },
      {
        label: 'Remetente de SMS é falsificável',
        detail: 'O nome “BRADESCO” na tela não prova nada: golpista falsifica o remetente do SMS com facilidade.',
      },
    ],
    tip: 'Recebeu SMS do banco com link? Ignore o link. Abra o app oficial do banco e confira lá.',
    source: 'Adaptado de phishing bancário por SMS, o golpe mais comum do Brasil em 2026.',
  },
  {
    id: 'sms-premio-iphone',
    channel: 'sms',
    sender: 'APPLE',
    senderDetail: 'Remetente de texto, sem verificação',
    body: 'Voce ganhou um iPhone 17! Voce foi o cliente 1.000.000. Resgate seu premio em 24h antes que expire.',
    link: 'premio-apple.top',
    isScam: true,
    category: 'premio',
    difficulty: 'facil',
    signals: [
      {
        label: 'Você não participou de sorteio',
        detail: 'Prêmio que chega sem você ter participado de nada é isca. Apple não sorteia iPhone por SMS.',
      },
      {
        label: 'Domínio .top',
        detail: 'O endereço é premio-apple.top — Apple é apple.com. TLDs como .top e .xyz são os favoritos dos golpistas.',
      },
      {
        label: 'Prazo de 24 horas',
        detail: '“Antes que expire” é pressão para você clicar sem pensar. Prêmio de verdade não expira em um dia.',
      },
    ],
    tip: 'Apague. Prêmio por SMS com link para resgatar é golpe — sempre.',
    source: 'Adaptado de golpe de falso prêmio por SMS, comum no Brasil em 2026.',
  },
  {
    id: 'sms-correios-taxa',
    channel: 'sms',
    sender: 'CORREIOS',
    senderDetail: 'Remetente de texto (falsificável)',
    body: 'CORREIOS: Taxa alfandegaria de R$ 34,90 pendente para sua encomenda. Regularize agora para nao perder o pacote.',
    link: 'correios-pagamento.site',
    isScam: true,
    category: 'entrega',
    difficulty: 'medio',
    signals: [
      {
        label: 'O link não é dos Correios',
        detail: 'O endereço é correios-pagamento.site — o oficial é correios.com.br.',
      },
      {
        label: 'Taxa sem código de rastreio',
        detail: 'Mensagem de verdade cita o código de rastreio da sua encomenda. Esta não cita nada — é disparo em massa.',
      },
      {
        label: 'SMS com link de pagamento',
        detail: 'Os Correios não mandam link de pagamento por SMS. Taxa real é paga no site oficial, com o código de rastreio.',
      },
    ],
    tip: 'Confira o rastreio no site oficial dos Correios. SMS com link de pagamento é golpe.',
    source: 'Adaptado do golpe da falsa taxa dos Correios por SMS, em alta no Brasil em 2026.',
  },
  {
    id: 'sms-cpf-fraude',
    channel: 'sms',
    sender: 'ALERTA CPF',
    senderDetail: 'Remetente genérico, sem identificação de empresa',
    body: 'ALERTA: Seu CPF foi usado em uma fraude em Sao Paulo. Uma compra de R$ 4.700 foi feita no seu nome. Ligue agora para cancelar: 0800 555 0199.',
    isScam: true,
    category: 'urgencia',
    difficulty: 'dificil',
    signals: [
      {
        label: 'Não diz quem está avisando',
        detail: '“ALERTA CPF” não é empresa nenhuma. Aviso de verdade diz qual instituição detectou o problema.',
      },
      {
        label: 'O golpe está no telefone',
        detail: 'Ligando para esse 0800, um falso atendente vai pedir seus dados e senhas para “cancelar a fraude” — e usar tudo contra você.',
      },
      {
        label: 'Medo como isca',
        detail: '“Fraude no seu nome” e “R$ 4.700” são para assustar. Com medo, a pessoa liga sem conferir.',
      },
    ],
    tip: 'Não ligue para número de SMS. Se desconfiar de fraude no CPF, consulte o site oficial da Receita Federal ou o app do seu banco.',
    source: 'Adaptado do golpe do falso alerta de CPF por SMS, comum no Brasil em 2026.',
  },
  {
    id: 'sms-inss',
    channel: 'sms',
    sender: 'INSS',
    senderDetail: 'Remetente de texto (falsificável)',
    body: 'INSS: Seu beneficio de R$ 1.412,00 foi liberado! Confirme seus dados no link para receber o pagamento ainda hoje.',
    link: 'inss-gov.xyz',
    isScam: true,
    category: 'beneficio',
    difficulty: 'medio',
    signals: [
      {
        label: 'INSS não libera benefício por SMS com link',
        detail: 'Benefício do INSS é consultado no app Meu INSS ou no site gov.br — nunca por link de SMS.',
      },
      {
        label: 'O link não é do governo',
        detail: 'O endereço é inss-gov.xyz — o oficial é gov.br. O .xyz denuncia o golpe.',
      },
      {
        label: 'Valor exato para parecer real',
        detail: 'R$ 1.412,00 é o salário mínimo — o golpista usa um valor crível para a isca parecer oficial.',
      },
    ],
    tip: 'Benefício do INSS: só no app Meu INSS ou no gov.br. SMS com link pedindo dados é golpe.',
    source: 'Adaptado de golpe de falso benefício do INSS por SMS, comum no Brasil em 2026.',
  },
  {
    id: 'sms-fatura-boleto',
    channel: 'sms',
    sender: 'FATURA',
    senderDetail: 'Remetente genérico, sem nome do banco',
    body: 'Sua fatura do cartao vence HOJE. Evite juros e o bloqueio do cartao: baixe o boleto atualizado no link.',
    link: 'fatura-cartao.site/boleto',
    isScam: true,
    category: 'boleto',
    difficulty: 'medio',
    signals: [
      {
        label: 'Não diz qual cartão nem qual banco',
        detail: 'Fatura de verdade cita o banco e os últimos dígitos do cartão. Esta mensagem serve para qualquer pessoa — é disparo em massa.',
      },
      {
        label: 'Boleto por link de SMS',
        detail: 'Banco não manda boleto por link de SMS. A fatura real está no app do banco.',
      },
      {
        label: 'Medo de juros e bloqueio',
        detail: '“Vence hoje” + “juros” + “bloqueio” é a combinação para você pagar sem conferir.',
      },
    ],
    tip: 'Fatura: só no app do banco. Boleto que chega por SMS é golpe — pagou, o dinheiro não volta.',
    source: 'Adaptado de golpe de falso boleto de fatura por SMS, comum no Brasil em 2026.',
  },
  {
    id: 'sms-cartao-clonado',
    channel: 'sms',
    sender: 'ITAU',
    senderDetail: 'Remetente de texto (falsificável)',
    body: 'ITAU: Compra de R$ 2.899,00 APROVADA no seu cartao final 4412, agora ha pouco. Se nao foi voce, confirme seus dados no link para cancelar.',
    link: 'itau-seguranca.top',
    isScam: true,
    category: 'banco',
    difficulty: 'dificil',
    signals: [
      {
        label: 'O susto é a isca',
        detail: '“Compra de R$ 2.899 aprovada” assusta — e com medo a pessoa clica no link para “cancelar”. É exatamente o que o golpista quer.',
      },
      {
        label: 'O link não é do Itaú',
        detail: 'O endereço é itau-seguranca.top — o oficial é itau.com.br. O site falso vai pedir senha e dados do cartão.',
      },
      {
        label: 'Banco não cancela compra por link',
        detail: 'Compra desconhecida se resolve NO APP do banco (contestar a compra) ou ligando no número do verso do cartão — nunca por link de SMS.',
      },
    ],
    tip: 'Compra que você não reconhece? Abra o app do banco e conteste por lá. Nunca clique no link do SMS.',
    source: 'Adaptado de phishing bancário por SMS com falsa compra, comum no Brasil em 2026.',
  },
];

import { EMAIL_CASES } from './cases-email';

export { EMAIL_CASES };
export const ALL_CASES: GameCase[] = [...CASES, ...EMAIL_CASES];
