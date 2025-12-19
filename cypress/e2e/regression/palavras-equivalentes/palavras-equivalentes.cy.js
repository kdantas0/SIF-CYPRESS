import { PalavrasEquivalentesPage } from '../../../support/pages';

describe('Palavras Equivalentes', { tags: ['@regression', '@palavras-equivalentes'] }, () => {
  beforeEach(() => {
    cy.login();
    PalavrasEquivalentesPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    PalavrasEquivalentesPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PalavrasEquivalentesPage.clickIncluir();
    PalavrasEquivalentesPage.verifyTitle(PalavrasEquivalentesPage.createTitle);
    PalavrasEquivalentesPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PalavrasEquivalentesPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PalavrasEquivalentesPage.editTitle);
    
    PalavrasEquivalentesPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

