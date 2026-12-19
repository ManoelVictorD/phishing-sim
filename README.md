# Phishing Sim 🎯

> **Jogo de treino anti-golpe em pt-BR — aprenda a reconhecer fraude jogando.**
>
> Você recebe mensagens de WhatsApp, SMS e e-mail e decide: é golpe ou é legítimo?
> A cada rodada, o jogo explica os sinais — e o que fazer na vida real.
>
> 100% local, offline, grátis, sem conta, sem servidor. Em pt-BR.

**Ao vivo:** https://manoelvictord.github.io/phishing-sim/

---

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baseline-1440.png)

## A dor

O leigo recebe **201 tentativas de golpe por ano** e só **42% das pessoas confiam que reconhecem uma fraude** (GASA 2026). Não existe treino prático e divertido para isso em pt-BR — só palestra chata de segurança. O resultado: cada golpe evitado é, em média, **R$ 1.287 que não se perde** (GASA 2026).

Quem paga por isso: a empresa que treina funcionários (o golpe é o incidente de segurança mais comum do Brasil) e qualquer pessoa que quer não cair em golpe — o público é o Brasil inteiro.

**Validação da dor (as 6 perguntas, antes de codar):**

1. **Quem paga?** A empresa que treina funcionários contra golpes — e qualquer pessoa que recebe golpes todos os dias no celular.
2. **Qual dor?** "Recebo mensagens estranhas o tempo todo e não sei dizer se é golpe — até eu, profissional de segurança, quase caí no golpe da TIM em 06/12/2026."
3. **O que ele usa hoje no lugar?** Nada prático — ou palestra de segurança (que ninguém lembra), ou pergunta para um parente, ou clica e torce.
4. **Quanto vale resolver?** Cada golpe evitado é R$ 1.287 em média que não se perde (GASA 2026). Para uma empresa, um funcionário treinado é um incidente a menos.
5. **Como ele descobre o produto?** Pelo link (PWA instalável, sem loja de aplicativo), por indicação de quem já jogou e pelo modo empresa (a empresa treina a equipe no mesmo aparelho).
6. **Qual é o menor entregável que prova o valor?** Jogar uma rodada: receber um golpe real adaptado, decidir, e ler na hora por que é golpe — em segundos, sem conta.

## O que é (posicionamento)

O Phishing Sim é o **TREINO**. Ele complementa o [checa-golpe](https://manoelvictord.github.io/checa-golpe/) (o **protetor**: cola a mensagem suspeita e descobre se é golpe). Aqui não se cola nada para verificar — aqui se **treina o olho** com casos reais, até reconhecer golpe no susto.

## Como jogar

1. **Leia a mensagem** como ela chegou — WhatsApp, SMS ou e-mail, com o visual do canal (o remetente, o link e a pressa são as pistas).
2. **Decida:** "É golpe" ou "É legítimo" — e diga o quanto tem certeza. Certeza vale mais pontos (×1,5); chute vale menos (×0,6).
3. **Aprenda na hora:** cada rodada explica os sinais do golpe (ou por que a mensagem é legítima) e o que fazer na vida real.
4. **Acerte em sequência** para subir o combo (até ×2), ganhe XP, suba de nível (Aprendiz do Olho → Lenda Anti-Golpe) e bata o seu recorde.

### Modos

| Modo | O que é |
|---|---|
| **Partida clássica** | 10 rodadas com mensagens de todos os canais, misturadas. |
| **Treino por canal** | Só WhatsApp, só SMS ou só e-mail — foque no seu ponto fraco. |
| **Modo empresa** | Cadastre funcionários (só o primeiro nome), cada um joga no mesmo aparelho e o relatório mostra a precisão por funcionário, por canal e por categoria — com exportação em CSV e JSON. Tudo local, nada sai do aparelho. |
| **Recordes** | Melhor pontuação, melhor combo, precisão geral e por canal, últimas 10 partidas. |

### Pontuação

| Regra | Valor |
|---|---|
| Base por dificuldade | Fácil 100 · Médio 150 · Difícil 200 |
| Confiança | Certeza ×1,5 · Acho que sim ×1,0 · Chute ×0,6 |
| Combo | +10% por acerto seguido (teto ×2) |
| Rapidez | +50 (≤ 10 s) · +25 (≤ 20 s) |
| Erro | 0 pontos, combo zera |
| XP | 1 ponto = 1 XP (sobe de nível) |

### Os casos

**36 casos** (24 golpes + 12 legítimas para confundir), em 3 canais:

- **Golpes reais brasileiros adaptados:** o golpe da TIM "CPF bloqueado" (o caso real que inspirou o projeto), falso prêmio, falso suporte pedindo o código do WhatsApp, falso emprego com taxa, golpe do Pix errado, falso parente "troquei de número", falsa taxa de entrega, falso boleto, phishing de banco, falsa fatura, falso benefício do INSS, falso prêmio de loteria, falso leilão de carro, entre outros.
- **Legítimas:** aviso real de compra do banco, confirmação de pedido, lembrete de consulta, aviso de entrega, fatura sem link, confirmação de agendamento no Detran, confirmação de compra com nota fiscal, extrato mensal, e outras.

Nenhum caso ensina a APLICAR golpe — todos ensinam a RECONHECER. Os links aparecem como texto e nunca são clicáveis.

## Limites honestos (leia antes de confiar cegamente)

- **O jogo treina, não garante.** Reconhecer os sinais reduz muito o risco, mas golpe novo e bem escrito existe — na dúvida, confirme no aplicativo oficial ou digitando o endereço você mesmo.
- **Os casos são adaptações educativas** de golpes reais — remetentes, valores e links foram adaptados; nenhum dado pessoal real aparece no jogo.
- **Este jogo informa, não substitui o bom senso nem a orientação do seu banco.** Se houve prejuízo, fale com o banco e registre um boletim de ocorrência.

## Stack

| Camada | Tecnologia |
|---|---|
| App | React 19 + Vite 8 + TypeScript 6.0.3 + Tailwind CSS 4 |
| 3D | three.js 0.180 — radar da tela inicial (three puro, sem react-three-fiber: um objeto só não justifica o peso) |
| PWA | vite-plugin-pwa (instalável, offline) |
| Dados locais | localStorage validado com Zod (recordes e modo empresa) |
| Validação | Zod (casos, recordes, nomes de funcionário) |
| Testes | Vitest + Testing Library |
| CI | GitHub Actions (lint + typecheck + testes + build + `npm audit` + Gitleaks + Trivy + Semgrep com SARIF + dependency review + OSSF Scorecard) |
| Deploy | GitHub Pages |

## Identidade visual

Própria, sem repetir nenhum outro projeto e sem o navy/teal/âmbar da Armadaine: **terracota `#7C2D12` + âmbar `#FBBF24` + creme `#FFFBEB`** — isca, alerta, jogo. Tipografia Archivo (títulos) + Inter (texto), auto-hospedadas. O veredito nunca depende só da cor: cada estado tem texto grande **e** símbolo diferente (✓ / ✕) — à prova de daltonismo. Animações respeitam `prefers-reduced-motion`.

## Como rodar

```bash
npm ci
npm run dev        # desenvolvimento
npm test           # testes (Vitest)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # build de produção + PWA (gera dist/)
```

## Segurança

O jogo roda inteiro no navegador: nenhum dado sai do aparelho, não há conta, servidor ou analytics. Os recordes e o relatório da empresa ficam no `localStorage` e podem ser apagados a qualquer momento. Veja `SECURITY.md` (como reportar vulnerabilidade) e `THREAT-MODEL.md` (modelo de ameaça, mapa OWASP Top 10:2025 e checklist da baseline v2.2).
- **Canary token (A49):** tripwire de detecção — https://canarytokens.com/about/terms/articles/ql22f1czht47zt64u9zj8xl53/index.html — se alguém acessar essa URL, um alerta vai para o e-mail de monitoramento do mantenedor.
## Próximos passos / Roadmap

- [ ] Mais casos (meta: 60), incluindo golpes de ligação e de anúncio falso.
- [ ] Modo "contra o relógio" (tempo por rodada, com ranking local).
- [ ] Editor de casos da empresa (a empresa adiciona os golpes que atingiram a equipe).
- [ ] Compartilhar o resultado da partida (imagem do placar).
- [ ] Tradução para espanhol (o golpe é latino-americano, não só brasileiro).

## Licença

MIT — veja `LICENSE`.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).

## Como usar

```bash
npm ci --ignore-scripts
npm run dev
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
