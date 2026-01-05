# SIF Cypress - Testes E2E

Projeto de testes end-to-end para o sistema SIF utilizando Cypress.

## Instalação

```bash
npm install
```

## Configuração

1. Copie o arquivo de ambiente:
```bash
cp cypress.env.json.example cypress.env.json
```

2. Edite `cypress.env.json` com suas credenciais:
```json
{
  "username": "seu_usuario",
  "password": "sua_senha",
  "baseUrl": "http://localhost:5173"
}
```

## Executar Testes

### Interface Gráfica
```bash
npm run cy:open
```

### Linha de Comando
```bash
npm run cy:run
```

### Por Navegador
```bash
npm run cy:run:chrome
npm run cy:run:firefox
```

### Por Tipo
```bash
npm run test:smoke      # Testes rápidos de navegação
npm run test:regression # Testes completos de regressão
```

### Por Módulo
```bash
npm run test:module "cypress/e2e/regression/demandas/**/*"
```

## Estrutura

```
sif-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── smoke/           # Testes rápidos
│   │   └── regression/      # Testes completos por módulo
│   ├── fixtures/            # Dados de teste
│   └── support/
│       ├── commands.js      # Comandos customizados
│       ├── e2e.js           # Configuração global
│       └── pages/           # Page Objects
├── cypress.config.js
├── cypress.env.json.example
└── package.json
```

## Page Objects

O projeto utiliza Page Objects para reutilização de código:

```javascript
import { DemandasPage } from '../support/pages';

DemandasPage
  .navigate()
  .clickPesquisar()
  .viewRecord();
```

## Comandos Customizados

- `cy.login()` - Realiza login via Keycloak
- `cy.loginAndVisit(path)` - Login + navegação
- `cy.waitForPageLoad()` - Aguarda carregamento
- `cy.clickButton(text)` - Clica em botão por texto
- `cy.clickTableAction(row, title)` - Ação em tabela
- `cy.searchAndWait()` - Pesquisa e aguarda
- `cy.verifyPageTitle(title)` - Verifica título
- `cy.verifyModalTitle(text)` - Verifica título modal
- `cy.closeModal()` - Fecha modal

## Tags

Use tags para filtrar testes:

```bash
npx cypress run --env grepTags="@smoke"
npx cypress run --env grepTags="@demandas"
```

## Ambiente QA

Para executar contra QA, altere a baseUrl no `cypress.config.js` ou:

```bash
npx cypress run --config baseUrl=https://sif-frontend-ru-sif.qa.ocp.pbh.gov.br
```

