# Produto — Phishing Sim 🎯

Phishing Sim — jogo de treino anti-golpe em pt-BR: receba mensagens de WhatsApp, SMS e e-mail e aprenda a reconhecer fraudes jogando. 100% local, offline, sem conta.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

N/A nomeado: feature toggles de experimento ou lançamento não se aplicam porque a superfície é jogo de treino local e offline, sem servidor, sem conta e sem variação por usuário. Variação legítima aqui é a rodada e o canal da mensagem simulada, escolhidos pelo jogo à vista de quem treina, nunca experimento escondido sobre quem aprende a reconhecer golpe. Se um dia houver servidor ou experimento, o toggle nasce com tipo, dono, remoção e teste nos dois estados, e nunca sobre a explicação do sinal do golpe.

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): rodadas de treino concluídas em que a pessoa decide golpe ou legítimo e nomeia o sinal antes de ler a explicação, em mensagens de WhatsApp, SMS e e-mail simuladas. Definição registrada sem telemetria coletada hoje; medição local quando existir, como hipótese de instrumentação futura, sem inventar dado.

Oportunidades a partir da dor real:
- mensagem estranha chega todo dia e a pessoa não sabe dizer se é golpe
- palestra de segurança não treina a decisão no momento da mensagem
- perguntar para um parente ou clicar e torcer vira o método padrão
- empresa treina funcionário sem prática no formato em que o golpe chega

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| jogo de decidir golpe ou legítimo com explicação do sinal a cada rodada | adotada | treina o olho no formato real da mensagem, sem conta e offline |
| palestra ou cartilha de alerta para ler e guardar | descartada | ler sobre o golpe não treina a decisão no susto |
| colar a mensagem suspeita para verificar | descartada | esse é o papel do protetor, aqui o papel é treino |
| imitar marca, número e nome oficial para parecer real | descartada | simulação rotulada, nada imitado de verdade |

Hipótese e teste de suposição com limiar antes de construir: explicação do sinal logo após a decisão faz a pessoa reconhecer o próximo golpe parecido. Teste: jogar rodadas completas dos três canais; limiar hipotético de nomear o sinal da última rodada sem reler a explicação. Sem amostra coletada e sem aprendizado afirmado.

### Kano (hipótese, sem amostra)

Classificação hipotética nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| simulação rotulada, sem imitar marca, nome ou número oficial | obrigatória | treinar contra golpe não pode parecer golpe |
| explicação do sinal e do que fazer na vida real a cada rodada | obrigatória | decidir sem entender o sinal não treina nada |
| mensagens nos três canais com o visual de cada canal | desempenho | quanto mais perto do formato real, mais transferível o treino |
| rodada curta jogável em segundos sem conta | desempenho | treino que exige cadastro não começa |
| modo empresa para treinar a equipe no mesmo aparelho | atrativa | treino da equipe sem instalar nada por pessoa |
| placar de sinais reconhecidos ao fim da sessão | atrativa | mostra o progresso dentro do treino |
| tema visual do jogo | indiferente | não muda o sinal; justificativa registrada |
| exportar o placar em imagem | indiferente | placar na tela resolve; mantida só se custo baixo |
| link clicável de verdade dentro da mensagem simulada | reversa | treino viraria armadilha; recusada |
| pedir dado pessoal para personalizar a rodada | reversa | reproduz o golpe dentro do treino; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto deste repo, unidade relativa própria, sem dado financeiro medido e sem padrão numérico reaproveitado de outro repo. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| rodadas novas a partir de golpe recente com fonte datada | 11 | 1 | 11,00 |
| treino rápido de uma mensagem só para o intervalo | 5 | 0,5 | 10,00 |
| revisão final dos sinais errados na sessão | 8 | 1 | 8,00 |
| guia imprimível de sinais para a equipe | 6 | 1,5 | 4,00 |
| rodada de e-mail com cabeçalho explicado em linguagem simples | 4,5 | 1,5 | 3,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: golpe muda de roteiro e as rodadas envelhecem. Resposta: mitigação: fonte e data de cada rodada conferidas na revisão; dono: mantenedor.
- Causa: pessoa confunde a mensagem simulada com mensagem real. Resposta: mitigação: simulação rotulada na tela em toda rodada; dono: mantenedor.
- Causa: jogo vira caça a ponto e o sinal passa batido. Resposta: sinal precoce: sinal nomeado a cada decisão; decisão: placar nunca esconde a explicação; dono: mantenedor.
- Causa: empresa usa o placar para punir funcionário. Resposta: decisão: placar é do treino no aparelho, sem relatório por pessoa; dono: mantenedor.
- Causa: rodada legítima ensina a desconfiar de tudo e travar o trabalho. Resposta: mitigação: mensagem legítima também explicada, com o sinal de confiança nomeado; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato nomeado; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| treinar jogando funciona melhor que ouvir palestra | desejabilidade | alta | baixa | jogar uma sessão e nomear o sinal da última rodada | perseverar se o sinal for nomeado; pivotar a explicação se não for |
| rodadas dos três canais cobrem o golpe que a pessoa recebe | viabilidade | alta | média | jogar os três canais e comparar os sinais | escrever rodada nova onde o roteiro repetir |
| fonte de cada rodada é mantida atual sem esforço grande | factibilidade | média | média | revisar uma rodada guiada e registrar o atrito | pivotar o processo se a revisão travar |
| linguagem simples do sinal é entendida sem jargão | desejabilidade | alta | baixa | ler a explicação e repetir com as próprias palavras | reescrever o sinal que travar |
| modo empresa cabe no mesmo aparelho sem conta | viabilidade | média | baixa | treinar duas pessoas em sequência no mesmo aparelho | ajustar a troca de jogador se confundir |
| PWA instalável basta para voltar ao treino | factibilidade | média | média | instalar e jogar offline do começo ao fim | perseverar se o fluxo fechar sem rede |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: rodadas de treino concluídas em que a pessoa decide golpe ou legítimo e nomeia o sinal antes de ler a explicação, em mensagens de WhatsApp, SMS e e-mail simuladas.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| pessoa que recebe mensagem estranha | para, nomeia o sinal e confere no canal oficial | rodada com explicação do sinal | a sessão completa termina nomeando o sinal |
| empresa que treina a equipe | roda o treino no mesmo aparelho sem conta por funcionário | modo empresa local | a troca de jogador não mistura placar |
| família que compartilha o link | manda o jogo em vez de só o alerta | link jogável sem instalação obrigatória | o jogo abre e joga sem conta nem dado |
| mantenedor | revisa fonte e data de cada rodada antes de envelhecer | registro de fonte por rodada | rodada vencida sai até ser re-revisada |

### Teste de porta falsa

Fonte: Testing Business Ideas, seção Fake Door. Protocolo registrado antes de qualquer exposição, sem resultado inventado: a porta ainda não foi exposta, nenhum clique, pedido ou amostra é afirmado aqui.

- Funcionalidade candidata: relatório de treino da equipe para a empresa, ainda não construído.
- Ponto de entrada e aviso honesto: ponto de entrada honesto na tela do modo empresa dizendo que o relatório está em estudo, com pedido de aviso opcional e sem coletar placar de ninguém. O clique leva a aviso de que ainda não existe, sem cobrar por algo inexistente.
- Hipótese registrada antes: hipótese: empresa que treina a equipe quer um resumo da sessão para registrar o treino.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se pelo menos 1 em cada 6 sessões de modo empresa expostas pedir aviso na janela registrada, hipótese declarada sem tráfego medido hoje.
- Registro do resultado: campo a preencher ao fim da janela com expostos, cliques e pedidos de aviso contados localmente, decisão de construir ou não construir e data da decisão; enquanto a janela não rodar, o resultado é declarado como não executado.
- Retirada do artefato: a porta é retirada ao fim da janela registrada, qualquer que seja o resultado, e só volta como funcionalidade construída se o limiar prévio for atingido; dono da retirada: mantenedor.
