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

export const EMAIL_CASES: GameCase[] = [
  // ─── E-MAIL — GOLPES ────────────────────────────────────────────────
  {
    id: 'em-banco-atualize',
    channel: 'email',
    sender: 'Bradesco',
    senderDetail: 'bradesco@bradesco-seguranca.com',
    subject: 'Atualize seus dados cadastrais — ação necessária',
    body: 'Prezado(a) cliente, identificamos dados desatualizados em sua conta. Para evitar o bloqueio, atualize seus dados cadastrais clicando no botão abaixo. O prazo é de 48 horas.',
    link: 'bradesco-seguranca.com/atualizar',
    isScam: true,
    category: 'banco',
    difficulty: 'medio',
    signals: [
      {
        label: 'O e-mail do remetente não é do banco',
        detail: 'O remetente é bradesco-seguranca.com — o oficial é bradesco.com.br. O nome “Bradesco” na tela é fácil de falsificar; o domínio, não.',
      },
      {
        label: 'Banco não pede atualização por e-mail',
        detail: 'Atualização cadastral se faz no app oficial ou na agência. E-mail com botão para “atualizar dados” é phishing.',
      },
      {
        label: 'Prazo de 48 horas',
        detail: 'A pressa é para você clicar sem olhar o remetente. Conta de verdade não bloqueia em 48h por e-mail.',
      },
    ],
    tip: 'E-mail do banco pedindo para clicar e atualizar dados: apague. Se ficou em dúvida, abra o app oficial.',
    source: 'Adaptado de phishing bancário por e-mail, o golpe mais comum do Brasil em 2026.',
  },
  {
    id: 'em-netflix',
    channel: 'email',
    sender: 'Netflix',
    senderDetail: 'suporte@netflix-billing.top',
    subject: 'Sua assinatura será cancelada hoje',
    body: 'Olá! Não conseguimos processar o pagamento da sua assinatura. Atualize seus dados de pagamento agora para não perder o acesso.',
    link: 'netflix-billing.top/pagamento',
    isScam: true,
    category: 'servico',
    difficulty: 'facil',
    signals: [
      {
        label: 'O remetente não é da Netflix',
        detail: 'O e-mail é netflix-billing.top — a Netflix real manda de netflix.com. O .top denuncia.',
      },
      {
        label: 'Pagamento só no site oficial',
        detail: 'Problema de pagamento se resolve entrando na sua conta pelo app ou digitando netflix.com — nunca por link de e-mail.',
      },
      {
        label: 'Medo de perder o acesso',
        detail: '“Será cancelada hoje” é pressão. Assinatura de verdade avisa com antecedência e no app.',
      },
    ],
    tip: 'E-mail de streaming pedindo pagamento: ignore o link e abra o app oficial do serviço.',
    source: 'Adaptado de phishing de streaming por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-conta-luz',
    channel: 'email',
    sender: 'ENEL',
    senderDetail: 'cobranca@enel-pagamentos.site',
    subject: 'Sua conta de luz está vencida — evite o corte',
    body: 'Prezado cliente, sua conta de energia no valor de R$ 312,45 está vencida. Efetue o pagamento pelo link abaixo para evitar o corte do fornecimento.',
    link: 'enel-pagamentos.site/boleto',
    isScam: true,
    category: 'boleto',
    difficulty: 'medio',
    signals: [
      {
        label: 'O remetente não é da Enel',
        detail: 'O e-mail é enel-pagamentos.site — a Enel usa enel.com.br. Domínio .site cobrando conta de luz é golpe.',
      },
      {
        label: 'Ameaça de corte imediato',
        detail: 'Corte de energia tem aviso prévio formal e prazo legal — não acontece por um e-mail com link.',
      },
      {
        label: 'Boleto por link de e-mail',
        detail: 'A conta real chega pelo app da distribuidora ou no site oficial. Boleto em link de e-mail é a forma do golpista receber o seu dinheiro.',
      },
    ],
    tip: 'Conta de luz: só no app da distribuidora ou no site digitado por você. Nunca pague boleto de e-mail.',
    source: 'Adaptado de golpe de falsa conta de luz por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-pix-recebido',
    channel: 'email',
    sender: 'Pix Central',
    senderDetail: 'notificacao@pix-central.site',
    subject: 'Você recebeu um Pix de R$ 1.850,00',
    body: 'Você recebeu um Pix no valor de R$ 1.850,00. Para confirmar o recebimento e liberar o valor na sua conta, clique no link abaixo.',
    link: 'pix-central.site/confirmar',
    isScam: true,
    category: 'urgencia',
    difficulty: 'facil',
    signals: [
      {
        label: 'Pix não precisa de confirmação por link',
        detail: 'Pix cai direto na conta — não existe “confirmar recebimento” por link. Quem pede isso quer seus dados bancários.',
      },
      {
        label: 'Não existe “Pix Central”',
        detail: 'Pix é um sistema do Banco Central, não uma empresa que manda e-mail. O remetente pix-central.site não existe de verdade.',
      },
      {
        label: 'Valor alto para atiçar a curiosidade',
        detail: 'R$ 1.850,00 “de graça” é a isca. A curiosidade faz clicar antes de pensar.',
      },
    ],
    tip: 'Pix recebido aparece no extrato do app do banco — sem link, sem confirmação. E-mail sobre Pix com link é golpe.',
    source: 'Adaptado de golpe de falso Pix recebido por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-rh-curriculo',
    channel: 'email',
    sender: 'RH Seleção & Talentos',
    senderDetail: 'selecao@rh-vagas-urgente.com',
    subject: 'Currículo aprovado! Envie seus documentos',
    body: 'Parabéns! Seu currículo foi aprovado para a vaga de Assistente Administrativo (R$ 3.800 + benefícios). Para iniciar o processo, envie cópia do CPF, RG e comprovante de residência respondendo este e-mail.',
    isScam: true,
    category: 'emprego',
    difficulty: 'dificil',
    signals: [
      {
        label: 'Você não se candidatou a essa vaga',
        detail: '“Currículo aprovado” para uma vaga que você nunca viu: o golpista dispara em massa e espera alguém morder.',
      },
      {
        label: 'Pede documento por e-mail',
        detail: 'CPF, RG e comprovante por e-mail são o kit completo para abrir conta, pedir empréstimo e aplicar golpes NO SEU NOME.',
      },
      {
        label: 'Empresa sem identidade',
        detail: '“RH Seleção & Talentos” com domínio rh-vagas-urgente.com: sem site oficial, sem CNPJ, sem endereço. Empresa real se identifica.',
      },
    ],
    tip: 'Nunca envie documento por e-mail para “RH” desconhecido. Processo seletivo real tem entrevista e empresa identificável.',
    source: 'Adaptado de golpe de falsa vaga por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-shein',
    channel: 'email',
    sender: 'SHEIN',
    senderDetail: 'entregas@shein-entrega.site',
    subject: 'Sua encomenda está retida na alfândega',
    body: 'Sua encomenda SHEIN está retida na alfândega brasileira. Pague a taxa de R$ 31,50 no link abaixo para liberar a entrega em até 24h.',
    link: 'shein-entrega.site/taxa',
    isScam: true,
    category: 'entrega',
    difficulty: 'medio',
    signals: [
      {
        label: 'O remetente não é da SHEIN',
        detail: 'O e-mail é shein-entrega.site — a SHEIN usa shein.com. O domínio .site entrega o golpe.',
      },
      {
        label: 'Taxa de alfândega não se paga por link de e-mail',
        detail: 'Taxa de importação, quando existe, aparece no rastreio oficial dos Correios e é paga no site dos Correios.',
      },
      {
        label: 'Sem número do pedido',
        detail: 'E-mail de verdade cita o número do seu pedido. Este não cita nada — é disparo em massa.',
      },
    ],
    tip: 'Encomenda retida? Confira no rastreio oficial dos Correios, com o código do pedido. E-mail com link de taxa é golpe.',
    source: 'Adaptado de golpe de falsa taxa de importação por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-mega-sena',
    channel: 'email',
    sender: 'Loterias CAIXA',
    senderDetail: 'premios@loterias-caixa-premios.com',
    subject: 'Você ganhou R$ 2,4 milhões na Mega-Sena!',
    body: 'Parabéns! Seu bilhete foi sorteado no concurso da Mega-Sena. Para resgatar o prêmio de R$ 2.400.000,00, pague a taxa de liberação de R$ 499,00 em até 48h.',
    isScam: true,
    category: 'premio',
    difficulty: 'facil',
    signals: [
      {
        label: 'Prêmio de loteria não se avisa por e-mail',
        detail: 'A Caixa não avisa ganhador por e-mail e nunca pede taxa para liberar prêmio. Prêmio se resgata na agência, com o bilhete.',
      },
      {
        label: 'Taxa para receber é golpe',
        detail: '“Pague R$ 499 para receber R$ 2,4 milhões” é a isca: o golpista só quer os R$ 499 — e os seus dados.',
      },
      {
        label: 'Você não jogou',
        detail: 'Se você não apostou, não ganhou. Golpista aposta que alguém vai acreditar mesmo assim.',
      },
    ],
    tip: 'Prêmio que pede pagamento para liberar não é prêmio. Apague e não responda.',
    source: 'Adaptado de golpe de falso prêmio de loteria por e-mail, clássico no Brasil.',
  },
  {
    id: 'em-leilao-carro',
    channel: 'email',
    sender: 'Leilão Carros Brasil',
    senderDetail: 'vendas@leilao-carros-ofertas.com',
    subject: 'Onix 2023 por R$ 18.900 — só hoje!',
    body: 'Oportunidade única: Chevrolet Onix 2023, único dono, por apenas R$ 18.900 (tabela: R$ 72.000). Para reservar, pague o sinal de R$ 1.000 via Pix. O carro está em nosso pátio em São Paulo.',
    isScam: true,
    category: 'servico',
    difficulty: 'dificil',
    signals: [
      {
        label: 'Preço impossível',
        detail: 'Onix 2023 por R$ 18.900 quando a tabela é R$ 72.000: preço de isca. Ninguém vende carro a um quarto do preço.',
      },
      {
        label: 'Sinal por Pix antes de ver o carro',
        detail: 'Pagar sinal sem ver o carro, sem contrato e sem conhecer a empresa é entregar o dinheiro. O “pátio” não existe.',
      },
      {
        label: 'Leilão sem identidade',
        detail: 'Leilão de verdade tem site oficial, edital, CNPJ e endereço verificável. Este tem só um e-mail e uma promessa.',
      },
    ],
    tip: 'Carro muito abaixo da tabela + sinal por Pix = golpe. Compre só em leiloeiro oficial, com edital e contrato.',
    source: 'Adaptado de golpe de falso leilão de carro por e-mail, comum no Brasil em 2026.',
  },
  {
    id: 'em-fatura-cartao',
    channel: 'email',
    sender: 'Nubank',
    senderDetail: 'faturas@nubank-seguro.com',
    subject: 'Fatura do seu cartão disponível — boleto em anexo',
    body: 'Olá! Sua fatura fechou. O boleto está em anexo — pague até o vencimento para evitar juros. Qualquer dúvida, responda este e-mail.',
    link: 'nubank-seguro.com/boleto',
    isScam: true,
    category: 'boleto',
    difficulty: 'dificil',
    signals: [
      {
        label: 'O remetente não é do Nubank',
        detail: 'O e-mail é nubank-seguro.com — o oficial é nubank.com.br. Um hífen a mais e o golpe passa.',
      },
      {
        label: 'Sem valor, sem vencimento, sem final do cartão',
        detail: 'Fatura de verdade cita o valor, o vencimento e os últimos dígitos do cartão. Esta é genérica — serve para qualquer pessoa.',
      },
      {
        label: 'Boleto em anexo de e-mail',
        detail: 'O Nubank não manda boleto em anexo por e-mail. A fatura real está no app, com o valor exato da sua conta.',
      },
    ],
    tip: 'Fatura: só no app do banco. E-mail com boleto em anexo ou link é golpe — pagou, o dinheiro não volta.',
    source: 'Adaptado de phishing de fatura de cartão por e-mail, comum no Brasil em 2026.',
  },

  // ─── LEGÍTIMAS ──────────────────────────────────────────────────────
  {
    id: 'wa-banco-compra',
    channel: 'whatsapp',
    sender: 'Itaú',
    senderDetail: 'Conta oficial verificada do banco',
    body: 'Compra aprovada: R$ 129,90 no cartão final 4521, hoje às 14:32, em Mercado Livre. Se não reconhece esta compra, ligue 4004-4828.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'medio',
    signals: [
      {
        label: 'Sem link e sem pedido de dados',
        detail: 'A mensagem só AVISA. Não pede para clicar em nada, não pede senha, código ou dado.',
      },
      {
        label: 'Detalhes que só o banco sabe',
        detail: 'Valor exato, final do cartão, hora e estabelecimento: é o registro real da sua compra.',
      },
      {
        label: 'O canal de contestação é o telefone oficial',
        detail: 'Ela manda ligar para o 4004-4828 — o número oficial do Itaú, que você pode conferir no verso do cartão.',
      },
    ],
    tip: 'Aviso de compra do banco, sem link e sem pedir dado, é legítimo. Se a compra não for sua, conteste no app do banco.',
    source: 'Mensagem legítima típica de banco brasileiro (padrão de alerta de compra).',
  },
  {
    id: 'wa-pedido-entregue',
    channel: 'whatsapp',
    sender: 'Americanas',
    senderDetail: 'Conta oficial da loja',
    body: 'Seu pedido #48291 foi ENTREGUE! Obrigado por comprar na Americanas. Quer avaliar sua experiência? Responda no app, na seção Meus Pedidos.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Cita o número do SEU pedido',
        detail: 'Pedido #48291: é um número específico, que você pode conferir no app da loja.',
      },
      {
        label: 'Sem link e sem cobrança',
        detail: 'Não pede pagamento, não pede dado, não tem link. Só informa a entrega e sugere avaliar NO APP.',
      },
      {
        label: 'Remetente conhecido',
        detail: 'É a conta oficial da loja onde você comprou — o mesmo canal das mensagens anteriores do pedido.',
      },
    ],
    tip: 'Confirmação de entrega sem link e sem pedido de pagamento é normal. Na dúvida, confira no app da loja.',
    source: 'Mensagem legítima típica de loja brasileira (confirmação de entrega).',
  },
  {
    id: 'wa-consulta',
    channel: 'whatsapp',
    sender: 'Clínica São Lucas',
    senderDetail: 'Número da clínica, que você já conhece',
    body: 'Lembrete: sua consulta com a Dra. Ana é amanhã, às 09:30, na Clínica São Lucas. Confirme sua presença respondendo SIM. Para remarcar, ligue (31) 3222-1000.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Detalhes reais e conferíveis',
        detail: 'Nome da médica, dia, hora e endereço da clínica: tudo que você agendou de verdade.',
      },
      {
        label: 'Sem link, sem pagamento, sem dado',
        detail: 'A mensagem só pede para responder SIM e dá o telefone da clínica para remarcar.',
      },
      {
        label: 'Contexto que você reconhece',
        detail: 'Você marcou essa consulta — a mensagem é a continuação de algo que você já fez.',
      },
    ],
    tip: 'Lembrete de consulta com detalhes que você reconhece é legítimo. Na dúvida, ligue no número que você já tem da clínica.',
    source: 'Mensagem legítima típica de clínica brasileira (lembrete de consulta).',
  },
  {
    id: 'wa-escola',
    channel: 'whatsapp',
    sender: 'Escola Crescer',
    senderDetail: 'Grupo oficial da escola',
    body: 'Comunicado: a reunião de pais será na quinta-feira, às 19h, no auditório da escola. Qualquer dúvida, fale com a secretaria pelo telefone que está na agenda do aluno.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Sem link, sem pedido de nada',
        detail: 'É só um comunicado: data, hora e local. Nenhuma ação urgente, nenhum pagamento.',
      },
      {
        label: 'Canal que você já conhece',
        detail: 'Chegou no grupo oficial da escola, o mesmo de sempre — não num número novo e desconhecido.',
      },
      {
        label: 'Nada a pagar, nada a clicar',
        detail: 'Comunicado legítimo informa; golpe sempre quer que você CLIQUE, PAGUE ou ENVIE algo.',
      },
    ],
    tip: 'Comunicado de escola no canal oficial, sem link e sem cobrança, é legítimo.',
    source: 'Mensagem legítima típica de escola brasileira (comunicado).',
  },
  {
    id: 'sms-entrega-hoje',
    channel: 'sms',
    sender: 'Transportadora',
    senderDetail: 'Remetente da transportadora da sua compra',
    body: 'Sua entrega chega HOJE entre 14h e 18h. Acompanhe a entrega no app da transportadora.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Sem link de pagamento',
        detail: 'A mensagem só avisa o horário. Não há taxa, boleto ou link para pagar.',
      },
      {
        label: 'Manda acompanhar no APP',
        detail: 'Em vez de link, ela aponta para o app oficial da transportadora — o caminho seguro.',
      },
      {
        label: 'Contexto real',
        detail: 'Você tem uma entrega a caminho — a mensagem combina com algo que você está esperando.',
      },
    ],
    tip: 'Aviso de entrega sem link e sem cobrança é legítimo. Acompanhe sempre no app oficial.',
    source: 'Mensagem legítima típica de transportadora brasileira (aviso de entrega).',
  },
  {
    id: 'sms-fatura',
    channel: 'sms',
    sender: 'Banco do Brasil',
    senderDetail: 'Remetente oficial do banco',
    body: 'Fatura do cartao final 8812 fechada: R$ 842,10. Vencimento 10/12. Pague pelo app do Banco do Brasil.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'medio',
    signals: [
      {
        label: 'Cita o final do cartão e o valor exato',
        detail: 'Final 8812 e R$ 842,10: detalhes da SUA conta, que você pode conferir no app.',
      },
      {
        label: 'Sem link e sem boleto',
        detail: 'Ela não manda boleto nem link — manda pagar PELO APP do banco. É o caminho seguro.',
      },
      {
        label: 'Sem urgência falsa',
        detail: 'Informa o vencimento (10/12) sem ameaça de bloqueio imediato nem juros no susto.',
      },
    ],
    tip: 'Aviso de fatura com valor e final do cartão, sem link, é legítimo. Pague sempre no app do banco.',
    source: 'Mensagem legítima típica de banco brasileiro (aviso de fatura).',
  },
  {
    id: 'sms-agendamento',
    channel: 'sms',
    sender: 'DETRAN-MG',
    senderDetail: 'Remetente oficial do Detran',
    body: 'Seu agendamento no Detran-MG foi confirmado para 12/12 as 10:00. Compareca com documento com foto. Para cancelar, acesse o site detran.mg.gov.br.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'medio',
    signals: [
      {
        label: 'Confirma algo que você agendou',
        detail: 'Data e hora exatas do agendamento que você fez — não é uma surpresa do nada.',
      },
      {
        label: 'O endereço citado é .gov.br',
        detail: 'detran.mg.gov.br é domínio oficial de governo. Golpista não consegue registrar .gov.br.',
      },
      {
        label: 'Sem pedido de dado ou pagamento',
        detail: 'A mensagem só confirma e pede documento com foto NO ATENDIMENTO. Nada por SMS.',
      },
    ],
    tip: 'Confirmação de agendamento com endereço .gov.br e sem pedido de dado é legítima.',
    source: 'Mensagem legítima típica de órgão público brasileiro (confirmação de agendamento).',
  },
  {
    id: 'em-compra-nf',
    channel: 'email',
    sender: 'Amazon.com.br',
    senderDetail: 'auto-confirm@amazon.com.br',
    subject: 'Pedido confirmado — Nota Fiscal disponível',
    body: 'Olá! Seu pedido #701-1234567-8901234 foi confirmado. Total: R$ 249,90. A nota fiscal está disponível na sua conta, na seção Meus Pedidos. Obrigado por comprar na Amazon.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'medio',
    signals: [
      {
        label: 'O remetente é amazon.com.br',
        detail: 'O domínio é o oficial da Amazon Brasil. Golpista usa domínio parecido — este é o certo.',
      },
      {
        label: 'Cita o número do pedido e o valor',
        detail: 'Pedido #701-1234567-8901234 e R$ 249,90: é a sua compra, conferível na sua conta.',
      },
      {
        label: 'Sem botão de pagamento, sem anexo suspeito',
        detail: 'Ela não pede para pagar nada — a nota fiscal está NA SUA CONTA, não em anexo estranho.',
      },
    ],
    tip: 'Confirmação de compra com número do pedido e remetente oficial é legítima. Confira sempre na sua conta, nunca por link.',
    source: 'Mensagem legítima típica de e-commerce brasileiro (confirmação de pedido).',
  },
  {
    id: 'em-extrato',
    channel: 'email',
    sender: 'Banco do Brasil',
    senderDetail: 'relacionamento@bb.com.br',
    subject: 'Seu extrato mensal está disponível',
    body: 'Olá! O extrato de novembro já está disponível. Acesse pelo aplicativo oficial do Banco do Brasil, na seção Extratos. Este e-mail é só um aviso — não responda.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'O remetente é bb.com.br',
        detail: 'Domínio oficial do Banco do Brasil. E o e-mail avisa que não é para responder — golpe sempre quer resposta ou clique.',
      },
      {
        label: 'Manda acessar pelo APP OFICIAL',
        detail: 'Em vez de botão, ela aponta para o aplicativo oficial. É o caminho seguro.',
      },
      {
        label: 'Só um aviso, sem ação urgente',
        detail: 'Nenhuma ameaça, nenhum prazo, nenhum pedido de dado. Aviso legítimo informa — não pressiona.',
      },
    ],
    tip: 'Aviso do banco sem link e sem pedido de dado é legítimo. Extrato: sempre no app oficial.',
    source: 'Mensagem legítima típica de banco brasileiro (aviso de extrato).',
  },
  {
    id: 'em-curso',
    channel: 'email',
    sender: 'Alura',
    senderDetail: 'cursos@alura.com.br',
    subject: 'Inscrição confirmada — Curso de Excel',
    body: 'Sua inscrição no curso de Excel foi confirmada! As aulas começam no dia 15/12 e você pode acessar tudo pela plataforma, com o seu login. Bons estudos!',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Confirma algo que você fez',
        detail: 'Você se inscreveu no curso — o e-mail é a confirmação de uma ação SUA.',
      },
      {
        label: 'O remetente é alura.com.br',
        detail: 'Domínio oficial da Alura, empresa conhecida. Nada de domínio estranho.',
      },
      {
        label: 'Sem link de pagamento, sem anexo',
        detail: 'O acesso é pela plataforma, com o seu login. Nenhum botão pedindo dado ou pagamento.',
      },
    ],
    tip: 'Confirmação de inscrição em serviço que você contratou, com remetente oficial, é legítima.',
    source: 'Mensagem legítima típica de plataforma de cursos brasileira (confirmação de inscrição).',
  },
  {
    id: 'em-atualizacao-app',
    channel: 'email',
    sender: 'Google Play',
    senderDetail: 'googleplay-noreply@google.com',
    subject: 'Atualização disponível para o seu app',
    body: 'Uma atualização do aplicativo que você usa está disponível. Atualize pela loja oficial do seu celular (Google Play ou App Store). Nunca baixe aplicativos por links de mensagem.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'medio',
    signals: [
      {
        label: 'O remetente é google.com',
        detail: 'Domínio oficial do Google. Golpista não manda e-mail de google.com.',
      },
      {
        label: 'Ela mesma ensina o caminho seguro',
        detail: '“Atualize pela loja oficial” e “nunca baixe por link de mensagem”: o e-mail legítimo ensina a não cair em golpe.',
      },
      {
        label: 'Sem botão, sem link, sem anexo',
        detail: 'Não há nada para clicar. A ação é no seu celular, na loja oficial.',
      },
    ],
    tip: 'App se atualiza pela loja oficial do celular — nunca por link de mensagem ou APK baixado.',
    source: 'Mensagem legítima típica de loja de aplicativos (aviso de atualização).',
  },
  {
    id: 'wa-condominio',
    channel: 'whatsapp',
    sender: 'Condomínio Ed. Atlântico',
    senderDetail: 'Número da administração, salvo no seu celular',
    body: 'Olá! O boleto de dezembro já está disponível no aplicativo do condomínio. Qualquer dúvida, fale com a portaria ou com a administração.',
    isScam: false,
    category: 'legitimo',
    difficulty: 'facil',
    signals: [
      {
        label: 'Número que você já conhece',
        detail: 'É o número da administração, salvo no seu celular — não um número novo e desconhecido.',
      },
      {
        label: 'Boleto no APP do condomínio, não por link',
        detail: 'Ela aponta para o aplicativo oficial, onde o boleto já está. Golpe mandaria o boleto por link.',
      },
      {
        label: 'Sem urgência, sem ameaça',
        detail: 'Só informa que o boleto está disponível. Nada de “pague agora ou será multado”.',
      },
    ],
    tip: 'Boleto de condomínio: só no app oficial do condomínio. Aviso sem link é legítimo.',
    source: 'Mensagem legítima típica de condomínio brasileiro (aviso de boleto).',
  },
];

/** Todos os casos do jogo (WhatsApp + SMS + e-mail). */
export const ALL_CASES: GameCase[] = [...CASES, ...EMAIL_CASES];
