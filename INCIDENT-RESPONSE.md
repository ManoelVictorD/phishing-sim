# Plano de resposta a incidente — Phishing Sim (A26)

> **Versão:** 1.0 — 2026-12-07.
> **Mantenedor responsável:** Manoel Victor Duarte
> (`victorduarterabelo@gmail.com`).
> **Natureza do projeto:** jogo web estático (PWA) publicado no GitHub
> Pages — sem back-end, sem conta, sem banco de dados, sem dado pessoal
> remoto. Não há dado de usuário para vazar nem servidor para invadir: o
> incidente típico aqui é **conteúdo errado ou código malicioso chegando ao
> jogador** (caso de golpe com veredito errado, XSS via texto de mensagem,
> dependência comprometida, deploy adulterado) — e é para isso que este plano
> existe. O resumo operacional vive em `SECURITY.md`; este documento é o
> plano completo.

## 1. O que é um incidente aqui

| Severidade | Exemplos | Prazo de contenção |
|---|---|---|
| **Crítica** | Código executando no aparelho do jogador (XSS real via texto de caso); caso ensinando o veredito errado em escala (o jogo treina errado); deploy do Pages adulterado ou com conteúdo que não é o do repositório; segredo vazado (não há segredo neste projeto — se aparecer um, é crítico por definição) | Até 24 h |
| **Alta** | Dependência com vulnerabilidade HIGH/CRITICAL (alerta do Dependabot ou falha do `npm audit` no CI); relatório da empresa vazando por exportação maliciosa (ex.: injeção de fórmula em CSV); caso com informação errada (sinal incorreto, fonte errada) | Até 72 h |
| **Média** | Alerta Dependabot medium; falha de SAST (Semgrep) sem exploração conhecida; erro de conteúdo pequeno (erro de digitação num caso, link de exemplo desatualizado) | Até 7 dias |
| **Baixa** | Alerta de higiene (Scorecard, SBOM desatualizado); melhoria de documentação de segurança | Próxima janela de manutenção |

## 2. Quem faz o quê

| Papel | Quem | Responsabilidade |
|---|---|---|
| Mantenedor (resposta) | Manoel Victor Duarte | Decide a severidade, executa a contenção, aprova a comunicação e o post-mortem |
| Reportante | Quem encontrou (usuário, leitor, ferramenta automática) | Reporta pelo canal de `SECURITY.md` (e-mail, sem issue pública) e recebe confirmação em até 5 dias úteis |

Não há plantão nem equipe: o jogo é estático e o dano de uma hora a mais
de exposição é limitado (não há dado remoto). O que não pode esperar é a
**contenção** de severidade crítica — ver §3.

## 3. Contenção imediata (primeira hora, severidade crítica)

O jogo é estático: **um novo deploy no Pages resolve em minutos**. Não há
servidor para desligar nem banco para isolar.

1. **Tirar do ar ou neutralizar o conteúdo:** se o problema está num caso
   (`src/game/cases.ts`) ou num texto exibido, remover o caso ou o texto e
   fazer deploy. Se o problema está no build/deploy (conteúdo adulterado),
   reverter o `main` para o último commit sabidamente bom e refazer o
   deploy — o workflow `pages.yml` publica a partir do `main`.
2. **Se houver segredo vazado** (não há segredo neste projeto; vale para
   qualquer credencial que venha a existir): revogar e rotacionar
   imediatamente, antes de qualquer outra coisa; depois, varrer o histórico
   com Gitleaks.
3. **Se a causa for dependência:** travar a versão (ou remover a
   dependência) e subir a correção; o CI bloqueia HIGH/CRITICAL em
   `npm audit` e no Trivy, então o `main` não recebe a correção sem passar
   por esses portões.
4. **Não apagar evidência:** guardar o commit, o alerta e os logs da run
   antes de reverter — o post-mortem precisa deles.

## 4. Investigação e correção (erradicação)

1. **Reproduzir** o problema localmente (o jogo roda 100% local: `npm ci`
   + `npm run dev`).
2. **Identificar a causa raiz** — as causas típicas neste projeto:
   - texto de caso com marca ativa (`<script>`, handler `on*=`,
     `javascript:`) — o React escapa o texto, mas o caso não deveria nem
     conter a marca (o teste `cases.test.ts` e a suíte adversária em
     `tests/adversarial.test.ts` cobrem isso);
   - caso com veredito ou sinal errado — erro editorial, corrigir o caso e
     revisar os demais da mesma categoria;
   - dependência vulnerável — atualizar (ver `THREAT-MODEL.md` §7, item 5:
     o histórico de como os alertas do `glob`/`minimatch` foram resolvidos);
   - Action ou workflow adulterado — Actions fixadas por SHA; revisar o
     diff do workflow.
3. **Corrigir com teste de regressão:** toda correção de segurança entra
   com um vetor na suíte adversária (`tests/adversarial.test.ts`) e a linha
   correspondente em `docs/adversarial-test.md` — sem teste, a correção não
   está completa.
4. **Validar antes de publicar:** `npm run lint`, `npm run typecheck`,
   `npm test`, `npm run build` e CI verde no `main`.

## 5. Comunicação

| Público | Canal | Quando |
|---|---|---|
| Quem reportou | E-mail (resposta ao reporte) | Confirmação em até 5 dias úteis; aviso da correção quando sair |
| Usuários do jogo | Aviso no README (e CHANGELOG, quando existir) | Sempre que a severidade for alta ou crítica, ou quando o conteúdo ensinado estava errado |
| Comunidade (repositório público) | Post-mortem curto no THREAT-MODEL (seção de incidentes) | Após a correção, antes de divulgar detalhes técnicos |

**Divulgação coordenada:** a correção sai primeiro, os detalhes depois.
Nunca publicar prova de conceito ou detalhe de exploração antes da correção
estar no ar. Não há dado de usuário neste projeto — se um dia houver, a
comunicação aos afetados passa a ser obrigatória e direta, e este plano
será revisado.

## 6. Recuperação e verificação

1. Deploy da correção no Pages e confirmação de que o site responde 200
   com o conteúdo corrigido (o deploy por Actions mostra a run verde).
2. Re-executar a suíte adversária e o CI completo no `main`.
3. Confirmar que os alertas (Dependabot, code scanning, secret scanning)
   relacionados fecharam via API do GitHub.
4. Se o incidente envolveu o relatório da empresa (CSV/JSON), avisar os
   usuários que exportaram o relatório no período e orientar a re-exportar.

## 7. Post-mortem (registro)

Todo incidente de severidade alta ou crítica gera um registro curto no
`THREAT-MODEL.md` (nova seção de incidentes) com:

- data e severidade;
- o que aconteceu e qual foi o impacto real (sem exagero);
- causa raiz;
- o que foi feito (contenção, correção, teste de regressão);
- o que muda para não se repetir.

Incidentes de severidade média ou baixa entram no registro apenas quando
deixam uma lição (ex.: um alerta medium que exigiu `overrides` no
`package.json` — documentar o motivo, como foi feito no §7 do
THREAT-MODEL).

## 8. Cenários prontos (o que fazer em cada caso)

| Cenário | Ação imediata |
|---|---|
| Caso com veredito errado (golpe marcado como legítimo ou vice-versa) | Crítica: remover/corrigir o caso, deploy, aviso no README (o jogo ensinou errado) |
| XSS via texto de mensagem | Crítica: remover o conteúdo, verificar se o React escapou (teste de regressão), deploy |
| Dependência HIGH/CRITICAL | Alta: atualizar ou remover; CI bloqueia o `main` até resolver |
| Alerta Dependabot medium | Média: atualizar na próxima janela; se o upstream não tiver versão compatível, avaliar `overrides` (documentar o motivo) |
| Segredo commitado | Crítica: revogar/rotacionar, remover do histórico, Gitleaks no histórico completo |
| Deploy do Pages com conteúdo estranho | Crítica: reverter o `main` para o último commit bom, refazer o deploy, revisar os workflows |
| Injeção de fórmula no CSV exportado | Alta: neutralizar a célula (apóstrofo inicial — já implementado em `csvCell`), orientar re-exportação |
| Placar local adulterado | Não é incidente: o recorde é local, sem ranking — só o próprio jogador é afetado (ver THREAT-MODEL, adversário 2) |
| Queda do GitHub Pages | Não é incidente deste projeto: aguardar o GitHub; o PWA instalado continua funcionando offline |

## 9. Revisão deste plano

- **Quando:** a cada auditoria de baseline e sempre que um incidente
  deixar uma lição.
- **O que conferir:** o e-mail de contato continua válido? Os prazos
  continuam realistas para um projeto mantido por uma pessoa? Os cenários
  prontos cobrem os vetores da suíte adversária atual?
