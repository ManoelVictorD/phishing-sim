# SLO e recuperação — Phishing Sim 🎯

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Alerta de queima em múltiplas janelas (A196, ESP-10)

Serviço medido: o jogo de treino anti-golpe publicado no GitHub Pages. Sonda: verificação horária de uptime da página publicada. Orçamento de erro da
janela de 30 dias: 1% das verificações. Taxa de queima é a razão entre a
taxa de erro observada na janela e a taxa admitida pelo orçamento;
queima 1 consome o orçamento exatamente no ritmo da janela.

| Severidade | Janela longa | Janela curta | Limiar nas duas | Ação |
| --- | --- | --- | --- | --- |
| Chamado imediato | 1 h | 5 min | queima acima de 14,4 | tratar como incidente em curso e abrir o procedimento de resposta |
| Chamado imediato | 6 h | 30 min | queima acima de 6 | incidente, com congelamento de mudança nova até estabilizar |
| Tarefa priorizada | 24 h | 2 h | queima acima de 3 | correção na frente da fila, sem chamado fora de hora |
| Tarefa de revisão | 72 h | 6 h | queima acima de 1 | revisar causa e orçamento antes de gastar o restante |

A janela curta é um doze avos da longa e precisa confirmar a longa:
alerta só dispara com as duas acima do limiar, para uma falha já
recuperada não acordar ninguém e uma falha nova não esperar a
janela longa fechar. Treino fora do ar perde o momento em que a pessoa acabou de receber a mensagem suspeita, então falha confirmada nas duas janelas sobe a severidade. A cada disparo registram-se precisão
(alerta verdadeiro ou falso), cobertura (incidente detectado ou
perdido), tempo até detectar e tempo até rearmar depois da
recuperação; limiar sem essas quatro medidas revisadas na rotação
de especialistas é considerado não calibrado. Fonte do método:
Google SRE Workbook, capítulo 5, Alerting on SLOs.

## Quando chamar uma pessoa (ESP-20, 2026-12-31)

Chamado somente com o jogo publicado inacessivel ou marcando golpe
como legitimo num caso, havendo correcao imediata (republicar,
corrigir o caso, reverter) e gente treinando naquele periodo.
Sonda que falha uma vez vira tarefa: acordar alguem por ruido faz
o alerta de caso que ensina errado, justamente o que forma vitima,
ser ouvido como exagero.
