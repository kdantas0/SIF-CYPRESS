import { PerfilPage } from '../../../support/pages';

describe('Perfil', { tags: ['@regression', '@perfil'] }, () => {
  beforeEach(() => {
    cy.login();
    PerfilPage.navigate();
  });

  it('Deve exibir página de perfil', () => {
    PerfilPage.verifyPerfilPage();
  });

  it('Deve carregar dados do usuário', () => {
    cy.get('body').should('be.visible');
    cy.waitForPageLoad();
  });
});

