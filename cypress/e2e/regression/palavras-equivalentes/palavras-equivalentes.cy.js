import { PalavrasEquivalentesPage } from '../../../support/pages';

describe('Palavras Equivalentes', { tags: ['@regression', '@palavras-equivalentes'] }, () => {
  beforeEach(() => {
    cy.login();
    PalavrasEquivalentesPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    PalavrasEquivalentesPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PalavrasEquivalentesPage
    .clickIncluir()
    .verifyTitle(PalavrasEquivalentesPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PalavrasEquivalentesPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PalavrasEquivalentesPage.editTitle)
      .clickVoltar();
    
  });


  it('Deve pesquisar e excluir registro', () => {
    PalavrasEquivalentesPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalTitle(PalavrasEquivalentesPage.deleteTitle)
      .closeModal();
  });
});

