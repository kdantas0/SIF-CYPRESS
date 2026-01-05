import { PlanoAcaoPage } from '../../../support/pages';

describe('Plano de Ação', { tags: ['@regression', '@plano-acao'] }, () => {
  beforeEach(() => {
    cy.login();
    PlanoAcaoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    PlanoAcaoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PlanoAcaoPage
    .clickIncluir()
    .verifyTitle(PlanoAcaoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PlanoAcaoPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PlanoAcaoPage.editTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e copiar registro', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .copyRecord()
      .verifyTitle(PlanoAcaoPage.copyTitle)
      .clickVoltar();
  });


  it('Deve pesquisar e visualizar histórico', () => {
    PlanoAcaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(PlanoAcaoPage.historicTitle)
      .clickVoltar();    
  });

});

