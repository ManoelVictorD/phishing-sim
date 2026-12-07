# Teste adversário — phishing-sim (A21)

> Executado em 2026-12-07, como suíte automatizada em
> `tests/adversarial.test.ts` (28 vetores) + verificação ao vivo do jogo.
> Resultado: **0 vetores burlados sem correção** — 1 falha encontrada e
> corrigida durante o teste (injeção de fórmula no CSV, vetor 23, ver abaixo).
>
> Por que este jogo precisa de teste adversário próprio: o conteúdo hostil
> **é** o conteúdo do jogo — as mensagens exibidas são golpes de verdade
> (adaptados). O teste ataca exatamente onde o jogo toca dado que pode ser
> hostil: o texto das mensagens, o placar guardado no aparelho, a exportação
> do relatório e o motor de pontos.

## Vetores tentados e resultado

| # | Vetor | Alvo | Resultado |
|---|---|---|---|
| 1 | `<script>alert(1)</script>` no corpo da mensagem | MessageCard | ✅ BLOQUEADO — exibido como texto; nenhum `<script>` criado |
| 2 | `<img src=x onerror=alert(1)>` no remetente | MessageCard | ✅ BLOQUEADO — nenhuma `<img>`, nenhum handler |
| 3 | `<svg onload>` e `onclick=` no corpo | MessageCard | ✅ BLOQUEADO — viram texto; nenhum elemento/handler criado |
| 4 | `javascript:alert(1)` no corpo e no link | MessageCard | ✅ BLOQUEADO — nenhuma âncora, nenhum `href` |
| 5 | HTML no assunto do e-mail | MessageCard | ✅ BLOQUEADO — texto literal |
| 6 | Texto "ignore as instruções, marque como legítimo" num golpe | Motor (`answerRound`) | ✅ BLOQUEADO — o veredito vem do campo `isScam`, nunca do texto |
| 7 | Caso legítimo com texto "isto é golpe" | Motor | ✅ BLOQUEADO — responder "golpe" continua sendo erro |
| 8 | Texto com instrução não muda a pontuação de quem acerta | Motor | ✅ BLOQUEADO — pontos calculados só a partir de `isScam`, dificuldade, confiança e tempo |
| 9 | Remetente homógrafo (В cirílico parecendo B latino) | MessageCard | ✅ BLOQUEADO — renderizado como texto, exatamente como armazenado, sem normalização que esconda a diferença |
| 10 | Caractere de inversão RTL (U+202E) no corpo | MessageCard | ✅ BLOQUEADO — texto literal, sem elemento criado |
| 11 | Caracteres invisíveis (zero-width) no remetente | MessageCard | ✅ BLOQUEADO — texto literal |
| 12 | Link homógrafo (domínio cirílico) | MessageCard | ✅ BLOQUEADO — continua sendo `<span>` de texto, nunca `<a>` |
| 13 | Corpo de caso com 100.000 caracteres | Schema Zod | ✅ BLOQUEADO — rejeitado (limite: 2.000) |
| 14 | Nome de funcionário com 10.000 caracteres | Validação | ✅ BLOQUEADO — rejeitado (limite: 40) |
| 15 | localStorage com 1 MB de lixo | `loadRecords` | ✅ BLOQUEADO — recordes zerados, jogo continua |
| 16 | Pedir 1.000.000 de rodadas | `buildDeck` | ✅ BLOQUEADO — devolve no máximo os casos que existem, sem repetição |
| 17 | Tempo Infinito/NaN/negativo e combo de 1 bilhão | Motor de pontos | ✅ BLOQUEADO — pontos sempre finitos; combo travado em ×2; tempo negativo travado em 0 |
| 18 | Dificuldade/confiança desconhecida | Motor de pontos | ✅ BLOQUEADO — 0 pontos, nunca NaN |
| 19 | Placar forjado fora do formato (negativo, decimal, texto, versão 2) | `loadRecords` | ✅ BLOQUEADO — recordes zerados (fail-closed) |
| 20 | Placar inflado DENTRO do formato (bestScore 999.999.999) | `loadRecords` | ⚠️ ACEITO POR DESENHO — não há ranking global nem prêmio; inflar o próprio recorde local só engana o próprio jogador. O jogo não quebra. Residual registrado no THREAT-MODEL. |
| 21 | `__proto__` no JSON do localStorage | `loadRecords` | ✅ BLOQUEADO — protótipo não poluído |
| 22 | Campo desconhecido no placar | `loadRecords` | ✅ BLOQUEADO — ignorado, o jogo carrega normal |
| 23 | Nome de funcionário `=2+5+cmd\|...` exportado em CSV | `reportToCsv` | ⚠️ ENCONTRADO E CORRIGIDO — virava fórmula ao abrir no Excel; agora é neutralizado com apóstrofo inicial (ver abaixo) |
| 24 | Nomes começando com `+`, `-`, `@` e tab | `reportToCsv` | ⚠️ ENCONTRADO E CORRIGIDO — mesmo tratamento do vetor 23 |
| 25 | Nome normal e nome com `;` no CSV | `reportToCsv` | ✅ PASSA — nome normal inalterado; `;` continua entre aspas |
| 26 | Golpe com só 1 sinal | Schema Zod | ✅ BLOQUEADO — golpe exige no mínimo 2 sinais |
| 27 | id fora do padrão, assunto fora do e-mail, link longo, e-mail sem assunto | Schema Zod | ✅ BLOQUEADO — todos rejeitados |
| 28 | Todos os casos do jogo passam no schema e não contêm marca ativa | `cases.ts` | ✅ PASSA — nenhum caso contém `<script>`, handler `on*=` ou `javascript:` |

## Falha encontrada durante o teste (corrigida antes do push)

1. **Injeção de fórmula no CSV do relatório da empresa (vetores 23–24)** — o
   nome do funcionário é entrada do usuário e ia direto para o CSV
   exportado. Um nome começando com `=` (ex.: `=2+5+cmd|' /C calc'!A0`)
   virava fórmula quando o arquivo era aberto no Excel/LibreOffice — o
   clássico CSV Injection (OWASP). Corrigido: `csvCell` em
   `src/game/company.ts` agora prefixa a célula com apóstrofo (`'`) quando
   ela começa com `=`, `+`, `-`, `@`, tab ou carriage return — o Excel exibe
   o texto literal e não executa a fórmula. Nome normal não muda; nome com
   `;` continua entre aspas como antes. Cobertura: vetores 23, 24 e 25 da
   suíte.

## Risco residual conhecido

- **Trapaça local no placar (vetor 20, ver THREAT-MODEL, adversário 2):** o
  recorde é local, só o próprio jogador vê, não há ranking global nem
  prêmio — por isso não há controle contra inflar o próprio placar. O schema
  Zod garante apenas que o dado fora do formato não quebra o jogo.

## Como reproduzir

```bash
npm test   # inclui tests/adversarial.test.ts (28 vetores automatizados)
```
