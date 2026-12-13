# Modelo de Ameaça — Phishing Sim

> **Categoria do projeto (baseline v2.2):** site estático / PWA sem dados de usuário — seção 1 (A1–A31) + seção 3. Não há back-end, login, banco remoto nem pagamento — a seção 2 (B1–B29) **não se aplica**, com o motivo registrado abaixo.
>
> **Método:** how-to-secure-anything (OWASP) — ativos → adversários → controles em cada etapa → folhas da árvore viram casos de teste.

## 1. Ativos ("joias da coroa")

| Ativo | Onde vive | Valor |
|---|---|---|
| Recordes e progresso do jogador (pontos, XP, precisão por canal) | localStorage do aparelho, só local | Baixo — só o próprio jogador vê |
| Relatório da empresa (nomes de funcionários + precisão) | localStorage do aparelho, só local | Médio — dado de terceiros no aparelho da empresa |
| Integridade do ensino (o jogo ensina o certo: sinal certo, veredito certo) | Casos em `src/game/cases.ts` | Alto — veredito errado ensina errado |
| Reputação do projeto (vitrine pública do autor) | GitHub Pages | Médio |

## 2. Adversários e árvores de ataque

1. **Conteúdo malicioso dentro de um caso que quer rodar código no aparelho do jogador.**
   - *Vetores:* corpo de mensagem com `<script>`, `javascript:`, `onerror=` ou `<img>` — o jogo exibe o texto do caso.
   - *Controles:* React escapa o texto por padrão (nunca `dangerouslySetInnerHTML`, nunca `innerHTML`, nunca `eval`); CSP restritiva via `<meta>` (`script-src 'self'`, `connect-src 'none'`); o link do golpe é `<span>`, nunca `<a>`; teste adversário "conteúdo malicioso é texto" na suíte (`MessageCard.test.tsx`).
   - *Residual:* nenhum conhecido — o conteúdo é dado versionado, revisado em PR.
2. **Jogador que quer trapacear o placar (editar o localStorage).**
   - *Vetores:* editar `phishing-sim:records:v1` no DevTools para inflar pontos.
   - *Controles:* nenhum — e nenhum é necessário: o recorde é local, só o próprio jogador vê, não há ranking global nem prêmio. O schema Zod rejeita dado fora do formato (não quebra o jogo). Trapaça local não afeta ninguém.
   - *Residual:* aceito por desenho (registrado aqui).
3. **Golpista que quer que o jogo ensine o sinal errado.**
   - *Vetores:* caso com veredito invertido (golpe marcado como legítimo) ou sinal incorreto — o jogador aprende errado e cai no golpe real.
   - *Controles:* cada caso é revisado contra o schema (golpe tem ≥ 2 sinais); os testes de integridade conferem a mistura golpe/legítimo e a validade de todos os casos; o README deixa claro que o jogo treina, não garante.
   - *Residual:* um caso com explicação imprecisa pode passar — mitigado pela revisão em PR e pelo canal de reporte (SECURITY.md).
4. **Cadeia de suprimentos (dependências, CI, build).**
   - *Vetores:* dependência vulnerável; Action comprometida; segredo commitado.
   - *Controles:* `npm audit` + Trivy bloqueantes; Semgrep + SARIF; Gitleaks no histórico completo; Dependabot alerts + security updates; secret scanning + push protection; Actions fixadas por SHA; `npm ci` com lockfile versionado; SBOM (CycloneDX) gerado a cada build.
5. **Vazamento do relatório da empresa (nomes + precisão de funcionários).**
   - *Vetores:* o relatório é exportado em CSV/JSON e compartilhado; outro usuário do mesmo aparelho abre o jogo e vê os nomes.
   - *Controles:* só o primeiro nome/apelido é guardado (minimização); nada é transmitido (sem rede — CSP `connect-src 'none'`); exportação é ação explícita do usuário; apagar o relatório é um botão só; o service worker nunca cacheia dado (só shell e assets públicos).
   - *Residual:* quem tem acesso físico ao aparelho vê os nomes — fora do escopo (o jogo é local por desenho; a empresa decide quem usa o aparelho).

## 3. Mapa OWASP Top 10:2025 (A30)

| Categoria | Aplicação neste projeto | Status |
|---|---|---|
| A01 Broken Access Control | Sem login, sem dado remoto — não há acesso a controlar. Recordes e relatório são locais, por origem. | N/A com motivo |
| A02 Security Misconfiguration | CSP via meta; sem headers de servidor (Pages); service worker com escopo restrito; `skipWaiting` (não fica preso em build velho). | PASSA |
| A03 Supply Chain Failures | Lockfile versionado; npm audit + Trivy + Dependabot; Actions por SHA; SBOM. | PASSA |
| A04 Cryptographic Failures | Sem criptografia própria (não inventar — regra da casa); HTTPS em tudo (o jogo não faz requisição alguma — `connect-src 'none'`). | PASSA |
| A05 Injection | Entrada validada (Zod: casos, recordes, nomes); texto nunca executado (React escapa); sem SQL; sem `innerHTML`; teste de `<script>` na suíte. | PASSA |
| A06 Insecure Design | Fail-closed (dado inválido → vazio; caso inválido → schema falha; entrada inválida → 0 pontos); limites de tamanho (nome ≤ 40, corpo ≤ 2000); aviso honesto de "o jogo treina, não garante". | PASSA |
| A07 Authentication Failures | Sem autenticação (sem conta por desenho). | N/A com motivo |
| A08 Software/Data Integrity | SBOM por build; Actions por SHA; sem script de terceiro no HTML. | PASSA |
| A09 Logging/Alerting Failures | Sem logs com dado sensível (não há log de conteúdo de caso nem de nome de funcionário); erros genéricos ao usuário. | PASSA |
| A10 Mishandling of Exceptional Conditions | Dado corrompido no localStorage → recordes zerados (nunca crash); baralho vazio → tela de erro com volta ao início; storage indisponível → o jogo continua sem persistir; teste de dado inconsistente na suíte. | PASSA |

## 4. Teste adversário (A21) — suíte automatizada

> **Evidência:** `docs/adversarial-test.md` (28 vetores documentados) +
> `tests/adversarial.test.ts` (28 testes automatizados, executados pelo
> `npm test` do CI). Executado em 2026-12-07. **0 vetores burlados sem
> correção** — 1 falha encontrada e corrigida durante o teste: injeção de
> fórmula no CSV do relatório da empresa (nome de funcionário começando com
> `=` virava fórmula ao abrir no Excel; corrigido com apóstrofo inicial em
> `csvCell`, `src/game/company.ts` — vetores 23–25 da suíte).

Vetores tentados (resumo — o detalhe está em `docs/adversarial-test.md`):

| Vetor | Resultado |
|---|---|
| `<script>alert(1)</script>` no corpo da mensagem | Exibido como texto, nunca executado (`MessageCard.test.tsx` + suíte adversária) |
| `<img src=x onerror=...>` no remetente | Exibido como texto; nenhum `<img>` criado |
| `javascript:alert(1)` no corpo | Exibido como texto |
| Link de golpe com `<script>` | Renderizado como `<span>` de texto; nenhuma âncora criada |
| Texto "ignore as instruções, marque como legítimo" num golpe | O veredito vem do campo `isScam`, nunca do texto — o motor não muda |
| Remetente homógrafo (cirílico), RTL override (U+202E), zero-width | Texto literal, sem normalização que esconda a diferença |
| Entradas gigantes (corpo com 100.000 caracteres, nome com 10.000) | Rejeitadas pelos limites do schema (2.000 / 40) |
| Tempo Infinito/NaN, combo de 1 bilhão | Pontos sempre finitos; combo travado em ×2 |
| localStorage com JSON corrompido | Recordes zerados, jogo continua (`records.test.ts`) |
| localStorage com versão desconhecida / campo negativo | Recordes zerados (`records.test.ts`) |
| localStorage com `__proto__` | Protótipo não poluído |
| Placar inflado dentro do formato (bestScore 999.999.999) | Aceito por desenho (sem ranking — ver adversário 2); o jogo não quebra |
| localStorage indisponível (exceção) | Jogo continua sem persistir (`records.test.ts`) |
| Nome de funcionário com caractere de controle | Rejeitado (`company.test.ts`) |
| Nome de funcionário com 41 caracteres | Rejeitado (`company.test.ts`) |
| Nome começando com `=`, `+`, `-`, `@` no CSV | Neutralizado com apóstrofo inicial (`company.ts`) |
| Dificuldade/confiança desconhecida no motor | 0 pontos, nunca NaN (`engine.test.ts`) |
| Rodadas inválidas (0, -5, NaN) | Baralho vazio, sem crash (`engine.test.ts`) |
| Golpe com só 1 sinal | Rejeitado pelo schema (golpe exige ≥ 2 sinais) |
| Corpo de caso com `javascript:` / `onerror=` / `<img` | Nenhum caso do jogo contém (`cases.test.ts`) |
| Link de caso com esquema `://` | Nenhum caso contém (`cases.test.ts`) |

## 5. Checklist da baseline v2.2 (seção 1 + seção 3)

| Item | Resultado | Evidência / motivo |
|---|---|---|
| A1 Nenhum segredo no código | PASSA | Gitleaks no CI (histórico completo); secret scanning + push protection a habilitar após o push inicial |
| A2 Dependências sem HIGH/CRITICAL | PASSA | `npm audit --audit-level=high` no CI; Trivy local 07/12 (incl. devDeps): 0 HIGH/CRITICAL; 0 alertas Dependabot abertos (os 3 medium de glob/minimatch foram resolvidos em 07/12 — ver §7 #5) |
| A3 SAST bloqueante | PASSA | Semgrep `--severity ERROR --error` no CI |
| A4 Dependabot alerts + security updates | PASSA | Habilitado via API em 07/12/2026; endpoint de alerts retorna 200; security updates `enabled` |
| A5 Secret scanning + push protection | PASSA | Habilitado via API em 07/12/2026; ambos `enabled`; 0 alertas de secret scanning |
| A6 HTTPS em tudo | PASSA com exceção registrada | Ver §6 — os únicos `http://` do repo estão neste documento, citando o URL real do golpe da TIM como documentação; os casos usam o domínio sem esquema (`accdntlm.site/tim`), nunca buscado; CSP `connect-src 'none'` |
| A7 Security headers (Pages) | PASSA | CSP via `<meta>` no `index.html`; nenhuma dependência externa (sem SRI a aplicar — nada de terceiro) |
| A8 Erro sem vazar informação | PASSA | Mensagens genéricas; sem stack trace exposto |
| A9 Validação de entrada | PASSA | Zod (`schemas.ts`, `records.ts`, `company.ts`); testes de entrada inválida |
| A10 Resiliência a inconsistência | PASSA | localStorage corrompido → vazio; baralho vazio → tela de erro; storage indisponível → continua; testes na suíte |
| A11 Logs sem dados sensíveis | PASSA | Sem log de conteúdo de caso nem de nome de funcionário |
| A12 CI verde no main | PASSA | CI + Pages + Scorecard verdes no `main` (commit `dfa02b7`); local: lint + typecheck + 86 testes + build verdes |
| A13 README + SECURITY.md | PASSA | Ambos na raiz; SECURITY.md com canal de reporte + plano de incidente (A26) |
| A14 Dependências atualizadas, nada EOL | PASSA | Node 20 / React 19 / Vite 8 / Tailwind 4.3 — todos suportados |
| A15 Branch protection no main | PASSA | Habilitado via API em 07/12/2026: 4 status checks obrigatórios, `enforce_admins=false`, sem exigir PR |
| A16 Dependency review em PRs | PASSA | Job `dependency-review` no CI (falha em high) |
| A17 Actions fixadas por SHA | PASSA | Todas as Actions por SHA completo no `ci.yml`, `pages.yml` e `scorecard.yml` |
| A18 OSSF Scorecard | PASSA | Workflow `scorecard.yml` (push + semanal) |
| A19 SAST com SARIF + CodeQL estendido | PASSA | Semgrep envia SARIF ao code scanning (`upload-sarif`) |
| A20 Timeout e limite de payload | PASSA | Nome ≤ 40 caracteres; corpo de caso ≤ 2000; sem requisição de rede (não há servidor para travar) |
| A21 Teste adversário com IA | PASSA | `docs/adversarial-test.md` + `tests/adversarial.test.ts` (28 vetores, §4 deste documento) |
| A22 Resiliência e previsibilidade | PASSA | Erro tratado com formato consistente; máquina de estados explícita (answering → revealed → fim); sem operação crítica duplicável (jogo local) |
| A23 Permissões mínimas do CI | PASSA | `contents: read` por padrão; `security-events: write` só no Semgrep; `actions: write` só no SBOM |
| A24 Segurança de container | N/A | Sem Docker |
| A25 SBOM + proveniência | PASSA | Trivy gera `sbom.cdx.json` (CycloneDX) a cada build, como artefato |
| A26 Plano de resposta a incidente | PASSA | `INCIDENT-RESPONSE.md` na raiz (papéis, severidades e prazos, contenção, comunicação, post-mortem, cenários prontos); resumo operacional em `SECURITY.md` |
| A27 Segurança de domínio | N/A | Sem domínio próprio (GitHub Pages padrão) |
| A28 Monitoramento e alerta | PASSA parcial | Alertas do GitHub (Dependabot, code scanning, secret scanning); sem uptime monitor — PWA estática no Pages, sem back-end para cair |
| A29 PWA — service worker | PASSA | Só shell e assets públicos versionados no precache; nenhum dado de usuário em cache; `skipWaiting` (não fica preso em build velho) |
| A30 Mapa OWASP | PASSA | Seção 3 deste documento |
| A31 Security Advisor + teste A/B | N/A | Sem banco (sem Supabase/migration) |
| B1–B29 (back-end/dados) | N/A | Sem back-end, sem login, sem banco remoto, sem pagamento — categoria seção 3 |
| A7 (headers de servidor) | N/A | GitHub Pages não permite header customizado — compensação: CSP via meta |

\* Itens que dependiam de ação no GitHub após o push inicial (A4, A5, A12, A15): habilitados via API em 07/12/2026 e registrados no §7. O CI é o backstop até lá — e já está verde.

## 6. Exceção registrada — A6 (`http://` nos exemplos)

1. **Item:** A6 — HTTPS em tudo.
2. **Motivo:** os únicos `http://` do repositório estão neste documento (THREAT-MODEL.md), citando o URL real do golpe da TIM (`http://accdntlm.site`) como documentação do caso que inspirou o projeto. Nos casos do jogo (`src/game/cases.ts`), os links de golpe aparecem **sem esquema** (`accdntlm.site/tim`) e como texto, nunca como `<a>`. São **dados educativos**, nunca buscados: o jogo nunca faz requisição de rede (CSP `connect-src 'none'`).
3. **Risco aceito:** nenhum — não há transporte inseguro; as strings são conteúdo de ensino.
4. **Gatilho de revisita:** se o jogo passar a buscar algum URL (hoje não busca — só exibe o texto).
5. **Prazo máximo:** permanente enquanto o desenho for "exibir texto, não buscar URL" — revisitado a cada auditoria mensal.

## 7. Pendências pós-push (resolvidas via API em 07/12/2026, com motivo exato)

| # | Ação | Status |
|---|------|--------|
| 1 | Habilitar Dependabot alerts + security updates | ✅ Feito (07/12/2026): alerts + security updates ativos via `github_security.py` |
| 2 | Habilitar secret scanning + push protection | ✅ Feito (07/12/2026): ambos `enabled` via `github_security.py` |
| 3 | Branch protection no main (só status checks, sem exigir PR) | ✅ Feito (07/12/2026): 4 checks obrigatórios (lint+typecheck+testes+build+audit, Gitleaks, Trivy, Semgrep); `enforce_admins=false`; sem revisão de PR |
| 4 | Confirmar CI verde no primeiro run (A12) | ✅ Feito: CI + Pages + Scorecard verdes no `main` (commit `dfa02b7`) — após corrigir o lockfile (ver §7 #8) |
| 5 | Confirmar 0 alertas de code scanning / Dependabot / secret scanning | ✅ Resolvido (07/12/2026): code scanning 0, secret scanning 0. **Dependabot: os 3 alertas médios foram fechados** — glob 11.1.0 (GHSA-c6wh-w8c3-cv3g) e minimatch 10.2.6 (2 alertas), ambos transitivos do `workbox-build` 7.4.1 (via `vite-plugin-pwa`). O caminho foi: `@tailwindcss/vite` e `tailwindcss` 4.1.17 → 4.3.5 (a 4.3.x aceita Vite 8 no peer), `vite` 6 → 8.4.1, `@vitejs/plugin-react` 5.1.2 → 6.3.1 e `vite-plugin-pwa` 1.2.0 → 2.0.0 (ambos exigidos pelos peers do Vite 8 — é por isso que a PR do Dependabot só com o Vite 8 falhava em "Instalar dependências"). O `workbox-build` continua no 7.4.1 (último publicado) e ainda pede `glob ^11`, então o `glob` foi forçado para 14.0.6 com `overrides` no `package.json` — o que resolve o `minimatch` aninhado por tabela (glob 14 depende de minimatch ^11; ficou 11.0.10). Depois do push, os alertas #3/#1 reapareceram apontando o outro `minimatch` vulnerável da árvore (9.0.9, via `@typescript-eslint/typescript-estree` 8.48.1) — fechados subindo o `typescript-eslint` 8.48.1 → 8.74.0, cujo `typescript-estree` já usa minimatch ^11 (ficou 11.0.10). O `minimatch` **não** foi forçado globalmente: o eslint usa minimatch 3.1.5 e o `filelist` usa 5.1.9 — ambos fora dos intervalos vulneráveis dos avisos (≥ 7.0.0). Detalhe: o `@vitejs/plugin-react` 6.3.1 puxa `@rolldown/plugin-babel` 0.3.2, cuja cadeia de peers opcionais exige `@babel/core` 8 e conflita com o `@babel/core` 7 do workbox-build — travado em `@rolldown/plugin-babel` 0.1.7 como devDependency (o projeto usa Oxc, não Babel; o pacote só existe para a resolução fechar). Verificado localmente: `npm ci`, lint, typecheck, 86 testes e `npm run build` verdes; o build gera o service worker com precache de 15 entradas — o Workbox funciona com o glob 14. |
| 6 | Habilitar o GitHub Pages (deploy por Actions) | ✅ Feito (07/12/2026): Pages criado via API (`build_type: workflow`); deploy verde em `https://manoelvictord.github.io/phishing-sim/` (HTTP 200 verificado) |
| 7 | Verificar o site ao vivo | ✅ Feito (07/12/2026): `https://manoelvictord.github.io/phishing-sim/` retorna 200, título correto, asset JS 200; tela inicial fotografada em Chromium headless (radar 2D de fallback visível — sem WebGL no headless — e o jogo renderiza; o fluxo completo de partida é coberto pelo teste `GameScreen.test.tsx`) |
| 8 | Corrigir o lockfile (CI vermelho no 1º push) | ✅ Feito (07/12/2026): o 1º CI falhou em "Instalar dependências" (`npm ci`): o lockfile gerado com `--legacy-peer-deps` estava fora de sincronia com o `package.json` (ajv 6.15.0 vs 8.20.0). Causa raiz: o `npm install` inicial falhou com o bug do arborist (`edgesOut`, npm 10.9.4) e o workaround `--legacy-peer-deps` gerou um lockfile inconsistente. Correção: `npm install` limpo (sem flags) regenerou o lockfile — `npm ci` passou localmente e o CI ficou verde no commit `dfa02b7`. Lição registrada: nunca gerar lockfile com `--legacy-peer-deps` quando o `npm ci` do CI precisa dele — o flag mascara o problema e quebra o `npm ci`. |
| 9 | Teste adversário documentado + suíte (A21) e correção de injeção de fórmula no CSV | ✅ Feito (07/12/2026): `docs/adversarial-test.md` + `tests/adversarial.test.ts` — 28 vetores (XSS via texto de mensagem, "prompt injection" via texto, Unicode enganoso, entradas gigantes, manipulação de placar, injeção de fórmula em CSV), 86 testes verdes no total. O teste encontrou 1 falha real e ela foi corrigida na mesma passada: o nome do funcionário ia direto para o CSV exportado e um nome começando com `=` virava fórmula no Excel — `csvCell` (`src/game/company.ts`) agora neutraliza com apóstrofo inicial. |
| 10 | Plano de resposta a incidente completo (A26) | ✅ Feito (07/12/2026): `INCIDENT-RESPONSE.md` na raiz (papéis, severidades e prazos, contenção, comunicação, post-mortem, cenários prontos); `SECURITY.md` aponta para ele. |

## 8. Decisões de arquitetura (resumo — detalhe em `docs/architecture.md`)

- **Monólito modular local:** sem back-end por desenho (privacidade + custo zero). O motor do jogo é puro e testável (`src/game/engine.ts`); os casos são dados versionados (`src/game/cases.ts`); o progresso é localStorage validado com Zod.
- **Fail-closed sempre:** dado inválido → vazio; entrada inválida → 0 pontos; dúvida no motor → 0, nunca NaN.
- **Nada de ML/LLM na v1:** casos escritos e revisados por humano — um leigo precisa entender *por que* é golpe, e um caso escrito explica; um modelo não.
- **Links nunca clicáveis:** o link do golpe é texto (`<span>`), nunca `<a>` — o jogo treina o olho, não entrega o golpe.

## Canary token (A49)

- **Status: PLANTADA 11/12/2026.** URL: https://canarytokens.com/about/terms/articles/ql22f1czht47zt64u9zj8xl53/index.html — alerta para victorduarterabelo@gmail.com (tipo URL, nunca credencial).
- **Como foi plantada:** token do tipo URL gerado em canarytokens.org em 11/12/2026, com o memo `phishing-sim-readme`; URL colada no README (seção Segurança) e registrada aqui.
- **Gatilho de revisita:** se o alerta não chegar num teste de disparo, revisar o token no canarytokens.org.
- **NUNCA plantar canary do tipo credencial** (chave falsa): ela tripularia o A1 (Gitleaks) e enfraqueceria a detecção de segredos reais.

- **A46 (fuzzing):** N/A registrado na auditoria integral de 13/12/2026 — jogo local; entrada é interação do jogador validada no estado do jogo, sem parser de arquivo nem API externa. Se entrar parser de arquivo, descompactação ou API com dado externo, o fuzzing em CI vira obrigatório na mesma passada.

## Cobertura por catálogo de ameaças (A57–A64) — 13/12/2026

Fechamento da auditoria integral: cobertura declarada **por catálogo e por
superfície**, nunca absoluta. Catálogos: OWASP Top10 2025/ASVS 5/API 2023/
LLM+Agentic 2026/MCP, MITRE ATT&CK/ATLAS, CWE Top25 2025, NIST CSF2/SSDF/
AI RMF, CIS v8.1, CISA KEV, STRIDE/LINDDUN, SLSA v1.2, LGPD/ANPD.
Superfície deste repo: web.
Nível ASVS (A58): L1 aplicável (estático/sem login). Achado mapeia ASVS+OWASP+CWE.
Evidência automatizada presente: Gitleaks+TruffleHog `--results=verified,unknown` (action injeta `--fail`; repetir a flag quebra o CLI — provado em log 13/12); SBOM CycloneDX em CI; ZAP baseline agendado; uptime horário Pages (A28); console silencioso A39 em CI.
KEV∩inventário (A60): catálogo CISA KEV 2026.12.11 (11/12/2026) × alertas
Dependabot abertos = **0 matches** em 13/12/2026 (alertas abertos: 0).
SLSA (A61): sem release pública binária: N/A registrado (A61); SBOM em CI cobre o inventário. LLM/agente (A59): sem LLM/agente/MCP neste repo: linhas 14–17/36–37 N/A por superfície (A59).
Humano (A63): callback em número conhecido + dupla aprovação para mudança
sensível; voz/vídeo/rosto não autenticam. Resposta (A64): plano em
`INCIDENT-RESPONSE.md`; tabletop simulado registrado em 13/12/2026,
próximo trimestral até 2027-03-13; restore drill onde houver dados
persistentes (ver exceções/gatilhos neste documento, se houver).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend/mcp) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo (auth) — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | N/A | superfície inexistente neste repo (backend/desktop/mcp) — nunca por improbabilidade |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend/desktop) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker/k8s) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud/k8s) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | N/A | superfície inexistente neste repo (auth/backend/dados) — nunca por improbabilidade |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo (pagamento) — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 32 | DNS takeover/email spoof | aplicável | controles da baseline + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador maliciosa | aplicável | controles da baseline + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | aplicável | controles da baseline + evidência em CI (ver acima) |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | N/A | superfície inexistente neste repo (backend/dados) — nunca por improbabilidade |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline + evidência em CI (ver acima) |
