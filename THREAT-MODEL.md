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

## 4. Teste adversário (A21) — antes da v1.0.0

Vetores tentados (todos na suíte, seções "teste adversário"):

| Vetor | Resultado |
|---|---|
| `<script>alert(1)</script>` no corpo da mensagem | Exibido como texto, nunca executado (`MessageCard.test.tsx`) |
| `<img src=x onerror=...>` no remetente | Exibido como texto; nenhum `<img>` criado |
| `javascript:alert(1)` no corpo | Exibido como texto |
| Link de golpe com `<script>` | Renderizado como `<span>` de texto; nenhuma âncora criada |
| localStorage com JSON corrompido | Recordes zerados, jogo continua (`records.test.ts`) |
| localStorage com versão desconhecida / campo negativo | Recordes zerados (`records.test.ts`) |
| localStorage indisponível (exceção) | Jogo continua sem persistir (`records.test.ts`) |
| Nome de funcionário com caractere de controle | Rejeitado (`company.test.ts`) |
| Nome de funcionário com 41 caracteres | Rejeitado (`company.test.ts`) |
| Dificuldade/confiança desconhecida no motor | 0 pontos, nunca NaN (`engine.test.ts`) |
| Rodadas inválidas (0, -5, NaN) | Baralho vazio, sem crash (`engine.test.ts`) |
| Corpo de caso com `javascript:` / `onerror=` / `<img` | Nenhum caso do jogo contém (`cases.test.ts`) |
| Link de caso com esquema `://` | Nenhum caso contém (`cases.test.ts`) |

## 5. Checklist da baseline v2.2 (seção 1 + seção 3)

| Item | Resultado | Evidência / motivo |
|---|---|---|
| A1 Nenhum segredo no código | PASSA | Gitleaks no CI (histórico completo); secret scanning + push protection a habilitar após o push inicial |
| A2 Dependências sem HIGH/CRITICAL | PASSA | `npm audit --audit-level=high` no CI; Trivy local 07/12 (incl. devDeps): 0 HIGH/CRITICAL; 3 alertas MEDIUM abertos no Dependabot (só build/lint — ver §7 #5) |
| A3 SAST bloqueante | PASSA | Semgrep `--severity ERROR --error` no CI |
| A4 Dependabot alerts + security updates | PASSA | Habilitado via API em 07/12/2026; endpoint de alerts retorna 200; security updates `enabled` |
| A5 Secret scanning + push protection | PASSA | Habilitado via API em 07/12/2026; ambos `enabled`; 0 alertas de secret scanning |
| A6 HTTPS em tudo | PASSA com exceção registrada | Ver §6 — os únicos `http://` do repo estão neste documento, citando o URL real do golpe da TIM como documentação; os casos usam o domínio sem esquema (`accdntlm.site/tim`), nunca buscado; CSP `connect-src 'none'` |
| A7 Security headers (Pages) | PASSA | CSP via `<meta>` no `index.html`; nenhuma dependência externa (sem SRI a aplicar — nada de terceiro) |
| A8 Erro sem vazar informação | PASSA | Mensagens genéricas; sem stack trace exposto |
| A9 Validação de entrada | PASSA | Zod (`schemas.ts`, `records.ts`, `company.ts`); testes de entrada inválida |
| A10 Resiliência a inconsistência | PASSA | localStorage corrompido → vazio; baralho vazio → tela de erro; storage indisponível → continua; testes na suíte |
| A11 Logs sem dados sensíveis | PASSA | Sem log de conteúdo de caso nem de nome de funcionário |
| A12 CI verde no main | PASSA | CI + Pages + Scorecard verdes no `main` (commit `dfa02b7`); local: lint + typecheck + 58 testes + build verdes |
| A13 README + SECURITY.md | PASSA | Ambos na raiz; SECURITY.md com canal de reporte + plano de incidente (A26) |
| A14 Dependências atualizadas, nada EOL | PASSA | Node 20 / React 19 / Vite 6 / Tailwind 4 — todos suportados |
| A15 Branch protection no main | PASSA | Habilitado via API em 07/12/2026: 4 status checks obrigatórios, `enforce_admins=false`, sem exigir PR |
| A16 Dependency review em PRs | PASSA | Job `dependency-review` no CI (falha em high) |
| A17 Actions fixadas por SHA | PASSA | Todas as Actions por SHA completo no `ci.yml`, `pages.yml` e `scorecard.yml` |
| A18 OSSF Scorecard | PASSA | Workflow `scorecard.yml` (push + semanal) |
| A19 SAST com SARIF + CodeQL estendido | PASSA | Semgrep envia SARIF ao code scanning (`upload-sarif`) |
| A20 Timeout e limite de payload | PASSA | Nome ≤ 40 caracteres; corpo de caso ≤ 2000; sem requisição de rede (não há servidor para travar) |
| A21 Teste adversário com IA | PASSA | Seção 4 deste documento + testes na suíte |
| A22 Resiliência e previsibilidade | PASSA | Erro tratado com formato consistente; máquina de estados explícita (answering → revealed → fim); sem operação crítica duplicável (jogo local) |
| A23 Permissões mínimas do CI | PASSA | `contents: read` por padrão; `security-events: write` só no Semgrep; `actions: write` só no SBOM |
| A24 Segurança de container | N/A | Sem Docker |
| A25 SBOM + proveniência | PASSA | Trivy gera `sbom.cdx.json` (CycloneDX) a cada build, como artefato |
| A26 Plano de resposta a incidente | PASSA | Em `SECURITY.md` (quem, conter, prazo, comunicar, registrar) |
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
| 5 | Confirmar 0 alertas de code scanning / Dependabot / secret scanning | ⚠️ Parcial (07/12/2026): code scanning 0, secret scanning 0. **Dependabot: 3 alertas médios abertos** — glob 11.1.0 (GHSA-c6wh-w8c3-cv3g, via workbox-build, build-time) e minimatch 9.0.9 (GHSA-c859-jr93-m5j4) + 10.2.6 (GHSA-g3hv-75wg-m249) (via @typescript-eslint/typescript-estree e via glob do workbox-build). As versões corrigidas (glob 14.0.6, minimatch 11.0.8) exigem major bump dos upstreams (workbox, typescript-eslint) — forçar via `overrides` quebraria o build/lint; aguardar o upstream (os PRs do Dependabot chegam quando houver versão compatível). Todas são dependências **só de build/lint, nunca embarcadas no PWA**; os padrões de glob/minimatch aqui vêm da configuração do próprio repo, não de entrada de usuário — risco real desprezível. O mesmo trio de alertas existe no projeto irmão checa-golpe, pelo mesmo motivo. Não descartar como "won't fix": manter aberto e acompanhado. |
| 6 | Habilitar o GitHub Pages (deploy por Actions) | ✅ Feito (07/12/2026): Pages criado via API (`build_type: workflow`); deploy verde em `https://manoelvictord.github.io/phishing-sim/` (HTTP 200 verificado) |
| 7 | Verificar o site ao vivo | ✅ Feito (07/12/2026): `https://manoelvictord.github.io/phishing-sim/` retorna 200, título correto, asset JS 200; tela inicial fotografada em Chromium headless (radar 2D de fallback visível — sem WebGL no headless — e o jogo renderiza; o fluxo completo de partida é coberto pelo teste `GameScreen.test.tsx`) |
| 8 | Corrigir o lockfile (CI vermelho no 1º push) | ✅ Feito (07/12/2026): o 1º CI falhou em "Instalar dependências" (`npm ci`): o lockfile gerado com `--legacy-peer-deps` estava fora de sincronia com o `package.json` (ajv 6.15.0 vs 8.20.0). Causa raiz: o `npm install` inicial falhou com o bug do arborist (`edgesOut`, npm 10.9.4) e o workaround `--legacy-peer-deps` gerou um lockfile inconsistente. Correção: `npm install` limpo (sem flags) regenerou o lockfile — `npm ci` passou localmente e o CI ficou verde no commit `dfa02b7`. Lição registrada: nunca gerar lockfile com `--legacy-peer-deps` quando o `npm ci` do CI precisa dele — o flag mascara o problema e quebra o `npm ci`. |

## 8. Decisões de arquitetura (resumo — detalhe em `docs/architecture.md`)

- **Monólito modular local:** sem back-end por desenho (privacidade + custo zero). O motor do jogo é puro e testável (`src/game/engine.ts`); os casos são dados versionados (`src/game/cases.ts`); o progresso é localStorage validado com Zod.
- **Fail-closed sempre:** dado inválido → vazio; entrada inválida → 0 pontos; dúvida no motor → 0, nunca NaN.
- **Nada de ML/LLM na v1:** casos escritos e revisados por humano — um leigo precisa entender *por que* é golpe, e um caso escrito explica; um modelo não.
- **Links nunca clicáveis:** o link do golpe é texto (`<span>`), nunca `<a>` — o jogo treina o olho, não entrega o golpe.
