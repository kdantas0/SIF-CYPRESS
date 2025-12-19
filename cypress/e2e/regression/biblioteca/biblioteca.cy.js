import { BibliotecaPage } from '../../../support/pages';

describe('Biblioteca', { tags: ['@regression', '@biblioteca'] }, () => {
  beforeEach(() => {
    cy.login();
    BibliotecaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    BibliotecaPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    BibliotecaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(BibliotecaPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    BibliotecaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(BibliotecaPage.editTitle);
  });
});

