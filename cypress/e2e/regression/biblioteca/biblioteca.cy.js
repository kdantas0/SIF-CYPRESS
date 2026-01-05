import { BibliotecaPage } from '../../../support/pages';

describe('Biblioteca', { tags: ['@regression', '@biblioteca'] }, () => {
  beforeEach(() => {
    cy.login();
    BibliotecaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    BibliotecaPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    BibliotecaPage
      .fillSelect(BibliotecaPage.seletorBiblioteca, 'Todas')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(BibliotecaPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    BibliotecaPage
      .fillSelect(BibliotecaPage.seletorBiblioteca, 'Todas')
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(BibliotecaPage.editTitle)
      .clickVoltar();
  });
});

