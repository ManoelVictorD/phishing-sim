# Arquitetura — Phishing Sim

> Método em 4 passos do `system-design-primer` (arsenal): requisitos →
> estimativa → APIs/modelo de dados → componentes. Decisões registradas
> (ADRs) neste documento.

## 1. Requisitos

### Funcionais

1. O jogador recebe mensagens (WhatsApp, SMS, e-mail) e decide se é golpe ou legítimo, com nível de confiança opcional.
2. A cada rodada, o jogo explica o porquê (os sinais) e o que fazer na vida real.
3. Pontuação, combo, níveis de dificuldade, placar e recordes locais.
4. Modo treino por canal (só WhatsApp, só SMS, só e-mail).
5. Modo empresa: relatório de acertos por funcionário — local, sem servidor — com exportação CSV/JSON.
6. Pelo menos 30 casos: golpes brasileiros adaptados + legítimas para confundir.

### Não funcionais

- **Offline primeiro:** o jogo funciona sem internet (o golpe chega onde não há Wi-Fi).
- **Privacidade por desenho:** nada sai do aparelho; sem conta, sem servidor, sem analytics. Recordes e relatório da empresa no localStorage, validados com Zod.
- **Óbvio para leigos:** dois botões grandes ("É golpe" / "É legítimo"), confiança em três palavras, explicação em linguagem simples. Nenhum jargão.
- **Fail-closed:** dado inválido → vazio; entrada inválida → 0 pontos; link de golpe nunca clicável.
- **Custo zero:** GitHub Pages; nenhuma ferramenta paga.
- **Acessível:** veredito nunca só por cor (texto + símbolo); contraste WCAG AA; `prefers-reduced-motion`; rótulos em todos os inputs; `lang="pt-BR"`; teclado operável.
- **Imersivo (nível WareTrack ou acima):** radar 3D na tela inicial (three.js puro, com fallback 2D), cartão da mensagem com inclinação 3D que segue o ponteiro, visual fiel do canal (WhatsApp/SMS/e-mail), animações de acerto/erro/combo, HUD ao vivo.

## 2. Validação da dor (as 6 perguntas — seção 8 de `conhecimento-engenharia.md`)

1. **Quem paga:** a empresa que treina funcionários contra golpes — e qualquer pessoa que recebe golpes todos os dias no celular.
2. **Qual dor:** "Recebo mensagens estranhas o tempo todo e não sei dizer se é golpe."
3. **O que ele usa hoje no lugar:** nada prático — palestra de segurança, pergunta para parente, ou clica e torce.
4. **Quanto vale resolver:** cada golpe evitado é R$ 1.287 em média que não se perde (GASA 2026).
5. **Como ele descobre o produto:** pelo link (PWA instalável), por indicação e pelo modo empresa.
6. **Menor entregável que prova o valor:** jogar uma rodada e ler na hora por que é golpe — em segundos, sem conta.

## 3. Estimativa de escala

- Uso: 1 usuário por aparelho; sem servidor; sem concorrência. O custo de uma partida é O(n) no baralho (36 casos) + O(1) por rodada. O localStorage guarda no máximo 10 precisões recentes + 200 funcionários + 1000 resultados de empresa.
- Não há escala de servidor para estimar — o desenho local é a decisão de escala.

## 4. Modelo de dados (local, localStorage + Zod)

```
records:  { version: 1, bestScore, bestCombo, gamesPlayed, totalCorrect,
            totalAnswered, totalXp, recentAccuracy[≤10],
            byChannel: { whatsapp|sms|email: { correct, total } } }
company:  { version: 1, employees: [{ id, name }] (≤200),
            results: [{ employeeId, score, correct, answered, bestCombo,
                        byChannel, byCategory, playedAt }] (≤1000) }
```

Nenhum dado pessoal além do primeiro nome do funcionário (fornecido pela própria empresa, no próprio aparelho); tudo apagável; sem sincronização.

## 5. Componentes

```
src/
  main.tsx                 — bootstrap (fontes, CSS, #root)
  App.tsx                  — máquina de telas (home → playing → results · records · company)
  game/
    types.ts               — tipos + constantes (canais, níveis, rótulos)
    cases.ts               — os 36 casos (dados versionados)
    engine.ts              — motor puro: pontuação, combo, níveis, baralho, nota
    records.ts             — recordes locais (Zod + localStorage)
    company.ts             — modo empresa (Zod + relatório + CSV/JSON)
  lib/
    schemas.ts             — schemas Zod (casos, confiança)
    motion.ts              — prefers-reduced-motion
  components/
    Radar3D.tsx            — radar 3D da tela inicial (three.js + fallback SVG)
    MessageCard.tsx        — a mensagem no visual do canal (WhatsApp/SMS/e-mail)
    GameScreen.tsx         — uma rodada por vez + explicação dos sinais
    ResultsScreen.tsx      — nota, pontos, precisão por canal, ponto fraco
    RecordsScreen.tsx      — recordes locais
    CompanyScreen.tsx      — funcionários, relatório, exportação
    HomeScreen.tsx         — radar, modos, como jogar
```

## 6. Decisões de arquitetura (ADRs)

| # | Decisão | Por quê |
|---|---|---|
| 1 | Sem back-end (jogo 100% local) | Privacidade + custo zero. O golpe chega no celular de quem não tem conta em nada — o treino também não pode exigir conta. |
| 2 | Casos como dados versionados, não código de regra | Cada caso carrega a própria explicação; adicionar um caso é adicionar dado, sem tocar no motor. O motor é puro e testável. |
| 3 | Motor puro (`engine.ts`) sem React/DOM | Testabilidade: toda a regra de pontuação, combo e nível é testada sem renderizar nada. |
| 4 | localStorage + Zod (não IndexedDB/Dexie) | O volume é pequeno (agregados, não histórico de mensagens) e o Zod já valida em toda leitura. Menos dependência, menos superfície. |
| 5 | three.js puro (sem react-three-fiber) no radar | Um único objeto 3D não justifica o peso do fiber + drei no bundle do PWA — mesmo padrão do escudo 3D do checa-golpe. |
| 6 | Link do golpe como `<span>`, nunca `<a>` | O jogo treina o olho, não entrega o golpe. Um link clicável num jogo sobre golpes seria o próprio golpe. |
| 7 | Confiança como multiplicador (não como pergunta separada) | Uma decisão por rodada (golpe/legítimo) + um toque na confiança: o fluxo fica rápido e o jogo não vira questionário. |
| 8 | Modo empresa no mesmo aparelho | A empresa treina a equipe sem servidor, sem conta e sem enviar dado de funcionário para lugar nenhum — LGPD por desenho (minimização). |
| 9 | Tailwind v4 + fontes auto-hospedadas | Sem requisição a CDN de fonte (LGPD + offline + CSP `connect-src 'none'`). |

## 7. Segurança (resumo — detalhe em `THREAT-MODEL.md`)

- CSP via `<meta>` (`connect-src 'none'` — o jogo não faz requisição de rede).
- Texto de caso sempre escapado (React); sem `dangerouslySetInnerHTML`, sem `innerHTML`, sem `eval`.
- Zod em toda entrada: casos, recordes do localStorage, nomes de funcionário.
- CI com Gitleaks (histórico completo), `npm audit` (HIGH/CRITICAL bloqueia), Trivy, Semgrep + SARIF, dependency review, OSSF Scorecard; Actions fixadas por SHA; SBOM por build.
- Teste adversário na suíte (A21): `<script>` no corpo da mensagem, localStorage corrompido, nome com caractere de controle, entrada inválida no motor.
