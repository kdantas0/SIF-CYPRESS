import { DespachoPadraoPage } from '../../../support/pages';

describe('Despacho Padrão', { tags: ['@regression', '@despacho-padrao'] }, () => {
  beforeEach(() => {
    cy.login();
    DespachoPadraoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    DespachoPadraoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DespachoPadraoPage
    .clickIncluir()
    .verifyTitle(DespachoPadraoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DespachoPadraoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DespachoPadraoPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DespachoPadraoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DespachoPadraoPage.editTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e visualizar histórico', () => {
    DespachoPadraoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(DespachoPadraoPage.historicTitle)
      .clickVoltar();
  });

});

