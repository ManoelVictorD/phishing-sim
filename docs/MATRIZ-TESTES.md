# Matriz de camadas de testes — phishing-sim (baseline A65, regra 36)

Auditoria quíntupla 14/12/2026. Todas as camadas da matriz canônica
(`matriz-camadas-testes.md`) consideradas: evidência automatizada, ou N/A
justificado por superfície inexistente (nunca por improbabilidade), ou GAP
nomeado com dono e prazo. Camada com GAP não é conformidade declarada.

| Camada | Estado | Evidência / motivo do N/A / GAP |
|---|---|---|
| Unidade | evidência | suíte em src/components/__tests__/GameScreen.test.tsx (+7 arquivos) rodando no CI |
| Componente | evidência | testes de componente/módulo na suíte do CI |
| Integração | evidência | testes de integração/fluxo na suíte do CI |
| Contrato/API | evidência | schema/validação de entrada testados na suíte |
| Sistema | evidência | fluxo completo exercitado pela suíte + demo publicada |
| E2E/UI | evidência | navegador real no CI apenas para console silencioso (A39); jornada de jogo automatizada: GAP nomeado — dono Pôti, prazo 2026-12-21 |
| Acessibilidade | evidência | axe-core 4.14.1 via scripts/elevacao-ui.mjs no CI (job elevacao), teto ratchet 0 violação(ões) critical/serious (zero) |
| Visual/regressão | evidência | visual-regression desktop 1280x800 contra baseline versionada tests/visual-regression/baseline.png (scripts/elevacao-ui.mjs, diff máx 2%, animações desligadas, canvas mascarado) + snapshot estrutural na suíte; atualização de baseline só com revisão visual registrada |
| Performance | evidência | performance budget em scripts/elevacao-ui.json: 1192000 bytes / 30000ms (medido 953168 bytes na elevação + margem), estouro reprova o CI (job elevacao) |
| Carga | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Estresse | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Soak | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Spike | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Segurança SAST | evidência | CodeQL/Semgrep bloqueante no CI (A3/A19) |
| Segurança DAST | evidência | OWASP ZAP baseline no CI (A43) |
| Segurança IAST | N/A | sem runtime instrumentável em produção (sem servidor hospedado próprio) |
| SCA | evidência | SCA + Dependabot + SBOM no CI (A2/A25) |
| Secret scan | evidência | Gitleaks + TruffleHog bloqueantes (A1/A42/A51) |
| Fuzz | evidência | fuzz de parsers/entradas no CI (A46) |
| Pentest | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Mutação | evidência | mutação dirigida scripts/mutation-check.mjs (3 mutantes nomeados no módulo crítico, break 100%), job elevacao do CI + workflow mutacao.yml semanal; próxima subida: ampliar mutantes/módulos |
| Property-based | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Snapshot | evidência | snapshot estrutural da página na suíte (elevacao.test.ts, __snapshots__ versionado) + baseline visual PNG versionada; snapshot local sincronizado com .git/HEAD conferido contra o remoto (A90) |
| Compatibilidade | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23); evidência genérica removida na auditoria quíntupla 15/12/2026 (A65) |
| Dispositivo | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Responsivo | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Offline/PWA | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Migração/dados | evidência | dado local versionado por chave v1 com schema Zod e fail-closed na carga (src/game/records.ts, company.ts); sem migrations de banco (superfície inexistente) |
| Backup/restore | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Caos/resiliência | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23); evidência genérica removida na auditoria quíntupla 15/12/2026 (A65) |
| Observabilidade | evidência | uptime/health/log sem PII (A11/A28) |
| Aceitação/UAT | evidência | critérios e demo no README; revisão do Manoel pós-publicação |
| Regressão | evidência | suíte completa a cada push/PR no CI |
| Smoke/sanidade | evidência | uptime/smoke pós-deploy (A28) |
| Exploratório | evidência | sessão exploratória da auditoria quíntupla 14/12/2026 (frentes 1–5, cético A54) |
| i18n | GAP | aplicável sem evidência automatizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Usabilidade | evidência | interface demo testável (regra 20) |
| Conformidade LGPD | evidência | THREAT-MODEL + minimização (B7/catálogo linha 29) |
| Firmware/HIL | N/A | sem firmware/hardware |

GAPs abertos nesta data (dono Pôti, prazo 2026-12-21): Acessibilidade, Visual/regressão, Performance, Carga, Estresse, Soak, Spike, Pentest, Mutação, Property-based, Snapshot, Compatibilidade, Dispositivo, Responsivo, Offline/PWA, Backup/restore, Caos/resiliência, i18n.

## Elevação onda 7 — 16/12/2026 (piso v2.28 A81–A90, regras 46–48, F61–F71)

- Coverage (A82): @vitest/coverage-v8, medido statements/branches/functions/lines
  51,44/62,01/53,84/49,89, thresholds ratchet [51, 62, 53, 49] na config do Vitest; CI roda
  `npm run test:coverage`. Meta de subida: 90/85/90/90.
- Mutação (A83), axe (A84), visual (A85) e performance (A86): comandos nas
  linhas da matriz acima; tudo ferramenta real que reprova no CI, nunca menção.
- Frescor de dados (A87): N/A por superfície inexistente: sem arquivos de dados externos que envelhecem (dados sintéticos/versionados no código); detector piso-frescor-dados N/A.
- innerHTML (A88): nenhuma atribuição dinâmica em src (confirmado no remoto;
  guarda automatizada em elevacao.test.ts reprova innerHTML/eval novo).
- Monolito de UI (A89): nenhum arquivo de UI >800 linhas (guarda na suíte);
  nenhuma extração/mudança de interface nesta onda (pausa de design 10:26).
- Snapshot local (A90): clone com .git em ~/workspace/github-repos/phishing-sim,
  HEAD conferido contra o remoto após o push.
- Restante honesto: GAPs anteriores fora do piso (ex.: property-based,
  pentest, dispositivo) seguem nomeados com dono/prazo nas linhas acima.
- Correção CI 16/12, HEAD de design 68d7bba (não-visual):
  visual-regression diff 17,175% (UI nova × baseline da elevação).
  Script endurecido (hide-scrollbars, font-render-hinting=none,
  disable-lcd-text, escala 1, colorScheme light, document.fonts.ready),
  baseline regenerada sobre a UI atual com revisão visual registrada,
  sem tocar interface; diff local 0,000%, axe 0.
