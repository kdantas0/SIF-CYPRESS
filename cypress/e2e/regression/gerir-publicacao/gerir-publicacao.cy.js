import { GerirPublicacaoPage } from '../../../support/pages';

describe('Gerir Publicação', { tags: ['@regression', '@gerir-publicacao'] }, () => {
  beforeEach(() => {
    cy.login();
    GerirPublicacaoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    GerirPublicacaoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    GerirPublicacaoPage.clickIncluir();
    GerirPublicacaoPage.verifyTitle(GerirPublicacaoPage.createTitle);
    GerirPublicacaoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    GerirPublicacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(GerirPublicacaoPage.viewTitle);
    
    GerirPublicacaoPage.clickVoltar();
  });
});

