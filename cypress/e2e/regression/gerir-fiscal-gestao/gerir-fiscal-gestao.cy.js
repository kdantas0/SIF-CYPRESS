import { GerirFiscalGestaoPage } from '../../../support/pages';

describe('Gerir Fiscal Gestão', { tags: ['@regression', '@gerir-fiscal-gestao'] }, () => {
  beforeEach(() => {
    cy.login();
    GerirFiscalGestaoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    GerirFiscalGestaoPage.verifyListPage();
  });

  it('Deve pesquisar registros', () => {
    GerirFiscalGestaoPage
      .clickPesquisar()
      .verifyTableHasData();
  });

  it('Deve acessar transferir agenda', () => {
    GerirFiscalGestaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .transferirAgenda()
      .verifyTitle(GerirFiscalGestaoPage.transferirTitle);
    
    GerirFiscalGestaoPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

