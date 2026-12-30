# Política de segurança

## Versões suportadas

| Versão | Suporte |
| ------ | ------- |
| 1.x    | ✅      |

## Reportando uma vulnerabilidade

Encontrou um problema de segurança? **Não abra uma issue pública.**

Envie um e-mail para **victorduarterabelo@gmail.com** com o assunto
`[phishing-sim] Vulnerabilidade de segurança` e inclua:

- descrição do problema e o impacto estimado;
- passos para reproduzir;
- versão/commit afetado (se souber).

Você receberá uma confirmação em até 5 dias úteis. A divulgação coordenada é
o padrão: a correção sai primeiro, os detalhes depois.

## Escopo de segurança deste projeto

O Phishing Sim é um jogo 100% local (sem backend, sem conta, sem dado pessoal):

- nenhum dado sai do navegador — os recordes e o relatório da empresa ficam
  em `localStorage`, validados com Zod em toda leitura (dado corrompido vira
  vazio, nunca quebra o jogo);
- os casos de golpe são educativos (ensinam a RECONHECER, não a aplicar) e os
  links aparecem como texto — nunca como `<a>` clicável;
- não há segredos, chaves ou credenciais no código, no histórico ou nos logs;
- a interface é construída com React (o texto é escapado por padrão — sem
  `dangerouslySetInnerHTML`, sem `innerHTML`, sem `eval`);
- Content Security Policy via `<meta>` no `index.html` (`connect-src 'none'`:
  o jogo não faz nenhuma requisição de rede);
- dependências auditadas no CI (`npm audit`) e atualizadas pelo Dependabot;
- varredura de segredos no histórico completo (Gitleaks) e de
  vulnerabilidades (Trivy) em toda execução do CI;
- SAST (Semgrep) com envio de SARIF ao code scanning do GitHub.

## Conteúdo educativo

O jogo é material **educativo**. Os casos de golpe são adaptações de golpes
reais que circularam no Brasil — remetentes, valores e links foram adaptados
e nenhum dado pessoal real aparece no jogo. As mensagens legítimas são
padrões típicos de bancos, lojas e órgãos públicos, sem dado real. As fontes
dos números citados (GASA 2026) estão no README.

## Plano de resposta a incidente (A26)

O plano completo está em [`INCIDENT-RESPONSE.md`](INCIDENT-RESPONSE.md)
(papéis, severidades e prazos, contenção, comunicação, post-mortem e
cenários prontos). Resumo operacional:

1. **Quem age:** o mantenedor (Manoel Victor Duarte).
2. **Conter:** remover o conteúdo afetado ou desativar o recurso (o jogo é
   estático — um novo deploy no Pages resolve em minutos); se houver segredo
   vazado (não há segredo neste projeto), revogar e rotacionar imediatamente.
3. **Prazo:** P0 (execução de código, vazamento de dado) em até 24h; demais
   em até 7 dias.
4. **Comunicar:** aviso no README/CHANGELOG; se houver usuário afetado (não
   há dado de usuário neste projeto), comunicar pelo canal público do repositório.
5. **Registrar:** post-mortem curto no THREAT-MODEL (seção de incidentes) e
   teste de regressão na suíte.

## Análise de causa raiz de vulnerabilidade (A196, ESP-12)

Registro vivo no padrão SSDF RV.3 (NIST SP 800-218): vulnerabilidade
confirmada ganha causa registrada além do sintoma, causas são
relidas ao longo do tempo em busca de padrão, o restante do
software é revisado em busca de semelhante da mesma classe com
correção proativa e o processo muda quando a causa puder voltar.

Caso já confirmado neste repositório: injeção de caminho no servidor local de elevação de interface, alerta CodeQL js/path-injection número 9 (commit 8426366). Causa raiz registrada:
o caminho pedido era juntado à base sem resolver e conferir se o resultado continuava dentro dela, classe clássica de travessia em ferramenta local. Varredura de semelhantes feita a partir dele: os demais servidores e scripts locais que servem arquivo foram relidos pelo mesmo padrão, com leitura pelo descritor contra corrida de sistema de arquivos.
Mudança de processo para a causa não voltar: ferramenta local que serve arquivo nasce com resolução, conferência de confinamento e teste de caminho fora da base recusado; alerta CodeQL novo registra classe e causa aqui antes de fechar. Toda
correção nova de vulnerabilidade entra neste registro no mesmo
commit da correção, com classe, causa, alcance da varredura e
teste de regressão nomeado; correção sem causa registrada não
fecha o caso.
