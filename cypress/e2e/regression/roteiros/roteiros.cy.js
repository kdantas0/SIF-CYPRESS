import { RoteirosPage } from '../../../support/pages';

describe('Roteiros', { tags: ['@regression', '@roteiros'] }, () => {
  beforeEach(() => {
    cy.login();
    RoteirosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    RoteirosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    RoteirosPage
    .clickIncluir()
    .verifyTitle(RoteirosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    RoteirosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(RoteirosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    RoteirosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(RoteirosPage.editTitle)
      .clickVoltar();
  });


  it('Deve pesquisar e excluir registro', () => {
    RoteirosPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalTitle(RoteirosPage.deleteTitle)
      .closeModal();
  });
});

