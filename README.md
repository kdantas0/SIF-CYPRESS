# SIF Cypress - Testes E2E

Projeto de automação de testes **End-to-End (E2E)** para o sistema **SIF**, utilizando **Cypress**.

O objetivo deste projeto é validar fluxos completos da aplicação garantindo qualidade nas funcionalidades críticas do sistema.

---

# Instalação

Instale as dependências do projeto:

```bash
npm install
```

---

# Configuração

### 1. Copiar arquivo de ambiente

```bash
cp cypress.env.json.example cypress.env.json
```

### 2. Configurar credenciais

Edite o arquivo `cypress.env.json`:

```json
{
  "username": "seu_usuario",
  "password": "sua_senha",
  "baseUrl": "http://localhost:5173"
}
```

---

# Executar os testes

## Abrir interface gráfica do Cypress

```bash
npx cypress open
```

---

## Executar via linha de comando

Executa todos os testes em modo **headless**.

```bash
npm run cy:run
```

---

## Executar por navegador

```bash
npm run cy:run:chrome
npm run cy:run:firefox
```

---

## Executar por tipo de teste

```bash
npm run test:smoke
npm run test:regression
```

**Smoke**

Testes rápidos para validar navegação e funcionamento básico.

**Regression**

Testes completos cobrindo funcionalidades principais.

---

## Executar por módulo

Executa apenas testes de um módulo específico.

```bash
npm run test:module "cypress/e2e/regression/demandas/**/*"
```

---

# Estrutura do Projeto

```
sif-cypress/
│
├── cypress/
│   ├── e2e/
│   │   ├── smoke/             # Testes rápidos
│   │   └── regression/        # Testes completos por módulo
│   │
│   ├── fixtures/              # Massa de dados
│   │
│   └── support/
│       ├── commands.js        # Comandos customizados
│       ├── e2e.js             # Configuração global
│       └── pages/             # Page Objects
│
├── cypress.config.js
├── cypress.env.json.example
└── package.json
```

---

# Page Objects

O projeto utiliza **Page Object Pattern** para reutilização de código e melhor manutenção.

Exemplo:

```javascript
import { DemandasPage } from '../support/pages';

DemandasPage
  .navigate()
  .clickPesquisar()
  .viewRecord();
```

---

# Comandos Customizados

Principais comandos utilizados no projeto:

* `cy.login()` → Realiza login via Keycloak
* `cy.loginAndVisit(path)` → Login + navegação
* `cy.waitForPageLoad()` → Aguarda carregamento da página
* `cy.clickButton(text)` → Clica em botão pelo texto
* `cy.clickTableAction(row, title)` → Executa ação em linha da tabela
* `cy.searchAndWait()` → Executa pesquisa e aguarda retorno
* `cy.verifyPageTitle(title)` → Valida título da página
* `cy.verifyModalTitle(text)` → Valida título do modal
* `cy.closeModal()` → Fecha modal

---

# Execução por Tags

Utilize **tags** para filtrar execuções.

```bash
npx cypress run --env grepTags="@smoke"
npx cypress run --env grepTags="@demandas"
```

---

# Executar contra ambiente QA

Para executar testes contra o ambiente QA:

```bash
npx cypress run --config baseUrl=https://sif-frontend-ru-sif.qa.ocp.pbh.gov.br
```

---

# Tecnologias utilizadas

* Cypress
* JavaScript
* Node.js
* Page Object Pattern
* Cypress Custom Commands

---

# Autor

**Kleber Dantas**

Analista de Qualidade especializado em automação de testes.

GitHub
https://github.com/kdantas0
