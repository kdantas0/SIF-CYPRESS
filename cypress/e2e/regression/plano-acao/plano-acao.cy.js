import { PlanoAcaoPage } from '../../../support/pages';

describe('Plano de Ação', { tags: ['@regression', '@plano-acao'] }, () => {
  beforeEach(() => {
    cy.login();
    PlanoAcaoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    PlanoAcaoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PlanoAcaoPage.clickIncluir();
    PlanoAcaoPage.verifyTitle(PlanoAcaoPage.createTitle);
    PlanoAcaoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PlanoAcaoPage.viewTitle);
    
    PlanoAcaoPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PlanoAcaoPage.editTitle);
    
    PlanoAcaoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e copiar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .copyRecord()
      .verifyTitle(PlanoAcaoPage.copyTitle);
    
    PlanoAcaoPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

