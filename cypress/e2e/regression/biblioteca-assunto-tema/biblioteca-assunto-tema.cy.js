import { BibliotecaAssuntoTemaPage } from '../../../support/pages';

describe('Biblioteca Assunto e Tema', { tags: ['@regression', '@biblioteca-assunto-tema'] }, () => {
  beforeEach(() => {
    cy.login();
    BibliotecaAssuntoTemaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    BibliotecaAssuntoTemaPage.verifyListPage();
  });

  it('Deve pesquisar registros', () => {
    BibliotecaAssuntoTemaPage
      .clickPesquisar()
      .verifyTableHasData();
  });
});

