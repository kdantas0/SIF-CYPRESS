import { BonecaEscalaPage } from '../../../support/pages';

describe('Boneca de Escala', { tags: ['@regression', '@boneca-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    BonecaEscalaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    BonecaEscalaPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    BonecaEscalaPage
      .selectStatusLiberada()
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(BonecaEscalaPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    BonecaEscalaPage
      .selectStatusLiberada()
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(BonecaEscalaPage.editTitle);
  });
});

