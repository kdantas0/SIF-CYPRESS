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
  cy.get('body').then($body => {
    if ($body.find('.barra-de-pesquisa').length) {
      cy.get('.barra-de-pesquisa')
        .contains('button:visible', text)
        .click();
    } else {
      cy.get('button:visible')
        .contains(text)
        .first()
        .click();
    }

/*
  cy.get('.barra-de-pesquisa')
    .contains('button', new RegExp(`^${text}$`, 'i'))   // texto exato, sem case
    .should('be.visible')
    .click();
*/

});


});

Cypress.Commands.add('clickTableAction', (rowIndex, actionTitle) => {
  cy.get('table tbody tr')
    .eq(rowIndex)
    .scrollIntoView()
    .within(() => {    
      cy.get(`button[title="${actionTitle}"]`, { timeout: 10000 })
        .click({ force: true });
    });
});

Cypress.Commands.add('searchAndWait', () => {
  cy.clickButton('Pesquisar');
  cy.waitForPageLoad();
});

Cypress.Commands.add('verifyPageTitle', (title) => {
  cy.get('h3').should('contain.text', title);
  cy.wait(2000)
  cy.window().then((win) => {
    if (win.document.body.scrollHeight > win.innerHeight) {
      cy.scrollTo('top');
    }
  });
  cy.screenshot({ capture: 'viewport', overwrite: true });
});

Cypress.Commands.add('verifyModalTitle', (title) => {
  cy.get('h5.modal-title').should('contain.text', title);
  cy.wait(2000)
  cy.screenshot({ capture: 'viewport', overwrite: true });
});

Cypress.Commands.add('selectOption', (selector, value) => {
  cy.get(selector).select(value);
});

Cypress.Commands.add('fillInput', (selector, value) => {
  cy.get(selector).clear().type(value);
});

Cypress.Commands.add('closeModal', () => {
  cy.get('.modal.show').within(() => {
    cy.contains('button', 'Cancelar').click();
  });
});

Cypress.Commands.add('clickVoltar', () => {
  cy.get('a.voltar, button.voltar, .btn-back').first().click({ force: true });
});

Cypress.Commands.add('tableHasRows', () => {
  // Aguarda o overlay de loading desaparecer primeiro
  cy.get('.loading-overlay', { timeout: 30000 }).should('not.exist');
  // Aguarda um pouco para garantir que a página está totalmente carregada
  cy.wait(1000);
  // Aguarda a tabela aparecer e ter pelo menos uma linha
  cy.get('table tbody tr', { timeout: 20000 })
    .should('exist')
    .and('have.length.greaterThan', 0);
});

/*
Cypress.Commands.add('verifyNotification', (message) => {
  cy.get('.toast, .notification, .alert')
    .should('be.visible')
    .and('contain.text', message);
});*/

Cypress.Commands.add('fillSelect', (selector, value) => {
  cy.get(selector).click();
  cy.contains(value)
    .should('exist')
    .click();  
 });


