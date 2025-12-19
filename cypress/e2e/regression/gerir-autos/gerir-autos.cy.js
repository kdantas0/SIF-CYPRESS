import { GerirAutosPage } from '../../../support/pages';

describe('Gerir Autos', { tags: ['@regression', '@autos'] }, () => {
  beforeEach(() => {
    cy.login();
    GerirAutosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    GerirAutosPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar auto pelo código', () => {
    GerirAutosPage
      .clickPesquisar()
      .verifyTableHasData()
      .clickCodigoAuto();
    
    cy.get('h5').should('contain.text', 'Visualizar Demanda');
    GerirAutosPage.closeAutoModal();
  });
});

