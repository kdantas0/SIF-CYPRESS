import { DemandasPage } from '../../../support/pages';

describe('Demandas', { tags: ['@regression', '@demandas'] }, () => {
  beforeEach(() => {
    cy.login();
    DemandasPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    DemandasPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DemandasPage
    .clickIncluir()
    .verifyTitle(DemandasPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DemandasPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DemandasPage.editTitle)
      .clickVoltar()
  });

  it('Deve pesquisar e excluir o registro', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalTitle(DemandasPage.deleteTitle)
      .closeModal();
  });

  it('Deve acessar Gerir Demanda', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .gerirDemanda()
      .verifyModalTitle(DemandasPage.gerirTitle)
      .closeModal();
  });
});

