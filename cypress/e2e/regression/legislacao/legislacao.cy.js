import { LegislacaoPage } from '../../../support/pages';

describe('Legislação', { tags: ['@regression', '@legislacao'] }, () => {
  beforeEach(() => {
    cy.login();
    LegislacaoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    LegislacaoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    LegislacaoPage
    .clickIncluir()
    .verifyTitle(LegislacaoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    LegislacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(LegislacaoPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    LegislacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(LegislacaoPage.editTitle)
      .clickVoltar();
  });


  it('Deve pesquisar e excluir registro', () => {
    LegislacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord(1, LegislacaoPage.deleteAction)
      .verifyModalTitle(LegislacaoPage.deleteTitle)
      .closeModal();
  });

});

