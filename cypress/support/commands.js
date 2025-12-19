Cypress.Commands.add('login', (username, password) => {
  const user = username || Cypress.env('username');
  const pass = password || Cypress.env('password');

  cy.session([user, pass], () => {
    cy.visit('/');
    cy.contains('Acessar como servidor da PBH').click({ force: true });
    cy.get('#username').type(user, { force: true });
    cy.get('#password').type(pass, { force: true });
    cy.get('#kc-login').click({ force: true });
    cy.url().should('not.include', 'auth');
  });
});

Cypress.Commands.add('loginAndVisit', (path) => {
  cy.login();
  cy.visit(path);
  cy.waitForPageLoad();
});

Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('.loading-overlay', { timeout: 15000 }).should('not.exist');
  cy.get('body').should('be.visible');
});

Cypress.Commands.add('clickButton', (text) => {
  cy.contains('button', text).should('be.visible').click();
});

Cypress.Commands.add('clickTableAction', (rowIndex, actionTitle) => {
  cy.get('table tbody tr')
    .eq(rowIndex)
    .within(() => {
      cy.get(`button[title="${actionTitle}"]`).click();
    });
});

Cypress.Commands.add('searchAndWait', () => {
  cy.clickButton('Pesquisar');
  cy.waitForPageLoad();
});

Cypress.Commands.add('verifyPageTitle', (title) => {
  cy.get('h3, h5').should('contain.text', title);
});

Cypress.Commands.add('selectOption', (selector, value) => {
  cy.get(selector).select(value);
});

Cypress.Commands.add('fillInput', (selector, value) => {
  cy.get(selector).clear().type(value);
});

Cypress.Commands.add('verifyModalVisible', (text) => {
  cy.get('.modal.show .modal-content').within(() => {
    cy.contains(text).should('be.visible');
  });
});

Cypress.Commands.add('closeModal', () => {
  cy.get('.modal.show').within(() => {
    cy.contains('button', 'Cancelar').click();
  });
});

Cypress.Commands.add('clickVoltar', () => {
  cy.get('button.voltar:visible').first().click({ force: true });
});

Cypress.Commands.add('confirmModalVoltar', () => {
  cy.get('#dataVoltarModal', { timeout: 10000 }).contains('button', 'VOLTAR').click();
});

Cypress.Commands.add('tableHasRows', () => {
  cy.get('table tbody tr').should('have.length.greaterThan', 0);
});

Cypress.Commands.add('verifyNotification', (message) => {
  cy.get('.toast, .notification, .alert')
    .should('be.visible')
    .and('contain.text', message);
});

