import { HomePage } from '../../../support/pages';

describe('Home', { tags: ['@regression', '@home'] }, () => {
  beforeEach(() => {
    cy.login();
    HomePage.navigate();
  });

  it('Deve exibir página inicial', () => {
    HomePage.verifyHomePage();
  });

  it('Deve carregar página sem erros', () => {
    cy.get('body').should('be.visible');
    cy.waitForPageLoad();
  });
});

