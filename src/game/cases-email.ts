// Casos de e-mail do Phishing Sim — separados de cases.ts (A107: sem
// monolito de código; conteúdo e ordem preservados).

import type { GameCase } from './types';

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
