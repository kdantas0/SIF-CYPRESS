import { ConveniosPage } from '../../../support/pages';

describe('Convênios', { tags: ['@regression', '@convenios'] }, () => {
  beforeEach(() => {
    cy.login();
    ConveniosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ConveniosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ConveniosPage
      .clickIncluir()
      .verifyTitle(ConveniosPage.createTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ConveniosPage.viewTitle)
      .clickVoltar()
  });

  it('Deve pesquisar e editar registro', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ConveniosPage.editTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e visualizar histórico', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(ConveniosPage.historicTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e excluir registro', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalTitle(ConveniosPage.deleteTitle)
      .closeModal();
  });

});

