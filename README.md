# qa-saucelabs

Testes automatizados do site [saucelabs.com](https://saucelabs.com), criados a partir de uma história de usuário registrada no Jira (QCISL-1), com apoio de IA (Claude).

Ferramentas: Cucumber (Gherkin em português), Playwright e Page Objects.

## História de usuário

> Como visitante do site da Sauce Labs, quero acessar a página do Real Device Cloud a partir da página inicial, para conhecer a solução de testes em dispositivos reais.

Detalhes e critérios de aceitação: [docs/historia-de-usuario.md](docs/historia-de-usuario.md).

## Requisitos

- Node.js 20, 22 ou 24
- npm

## Instalação

```bash
npm install
npx playwright install chromium
```

## Execução

```bash
npm test
```

O navegador abre visível e executa os cenários CA01 e CA02. O resultado aparece no terminal e em `reports/relatorio.html`. Se um cenário falhar, um print da tela é salvo em `reports/`.

Como o alvo é um site externo, mudanças nele podem exigir ajustes nos testes.

## Estrutura

```
features/            cenários em Gherkin
features/steps/      passos e abertura/fechamento do navegador
src/pages/           Page Object da página inicial
docs/                história de usuário e registro no Jira
```
