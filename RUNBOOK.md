# Runbook de operação: Phishing Sim

Procedimento derivado do README, dos workflows em `.github/workflows/`
e de `docs/SLO.md` e `docs/ROLLBACK.md` deste repositório. Nada aqui
foi inventado: sem endpoint, contato ou etapa que o repositório não
tenha. O canário de segurança do repositório nunca é acessado nem
citado por endereço neste roteiro.

## Escopo

Jogo de treino anti-golpe em pt-BR: mensagens de WhatsApp, SMS e
e-mail chegam e o jogador decide se é golpe ou legítimo, com
explicação dos sinais e do que fazer na vida real a cada rodada.
100% local, offline, grátis, sem conta e sem servidor.

## Subida local

```bash
npm ci
npm run dev
npm test
npm run build
```

O build de produção gera o PWA em `dist/`, como mostra o README.

## Publicação

Push na branch principal dispara `ci.yml`, `canary-trava.yml`,
`fuzz.yml`, `mutacao.yml`, `pre-commit.yml`, `scorecard.yml`,
`secret-scan.yml`, `socket.yml`, `uptime.yml` e `zap.yml`. O workflow
`pages.yml` publica o jogo em
https://manoelvictord.github.io/phishing-sim/ e `release.yml` cuida
das releases.

## Saúde e verificação

O `docs/SLO.md` pede demonstração e serviço disponíveis e íntegros,
com orçamento de erro mensal de 1% das verificações de uptime.
Confira `uptime.yml`, o jogo abrindo com console limpo e uma rodada
completa: ler, decidir, ver a explicação e avançar.

## Incidente

- Caso ensinado errado, golpe marcado como legítimo ou o contrário:
  trate como incidente de conteúdo, corrija o caso e a explicação
  com teste, porque o jogo ensina o olho do jogador.
- Link de golpe clicável de verdade no jogo: pare a publicação até
  provar por teste que nenhum caso leva para fora.
- Registre o observado, o commit em produção e o horário antes de
  corrigir. Correção entra pelo fluxo normal, com CI verde, nunca por
  edição direta no artefato publicado.
- Vulnerabilidade ou segredo exposto nunca vai para issue pública:
  siga o canal privado de `SECURITY.md`.
- Roteiro geral em `INCIDENT-RESPONSE.md`.

## Rollback

- Identifique a última release ou tag boa em GitHub Releases.
- Restaure o artefato dela com redeploy do commit da tag no Pages,
  sem tocar o progresso salvo no aparelho do jogador.
- Verifique depois: jogo abrindo, console limpo e suíte verde no
  commit restaurado.
- Registre causa e correção no `CHANGELOG.md` antes de nova release.
- Exercite este roteiro a cada release maior, como pede
  `docs/ROLLBACK.md`.

## Contatos e papéis

- Mantenedor: conta `ManoelVictorD` no GitHub, dona do repositório.
- Dúvida de uso e bug: templates de issue do repositório, sem dado
  pessoal nem segredo, conforme `SUPPORT.md`.
- Segurança: somente o relato privado descrito em `SECURITY.md`.
- Não há plantão, telefone nem e-mail de suporte publicados neste
  repositório; não prometa prazo fora de `SUPPORT.md` e `docs/SLO.md`.
