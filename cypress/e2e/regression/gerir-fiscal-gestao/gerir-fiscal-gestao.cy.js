import { GerirFiscalGestaoPage } from '../../../support/pages';

describe('Gerir Fiscal Gestão', { tags: ['@regression', '@gerir-fiscal-gestao'] }, () => {
  beforeEach(() => {
    cy.login();
    GerirFiscalGestaoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    GerirFiscalGestaoPage.verifyListPage();
  });

  it('Deve pesquisar registros', () => {
    GerirFiscalGestaoPage
      .clickPesquisar()
      .verifyTableHasData();
  });

  it('Deve pesquisar e gerenciar o registro', () => {
    GerirFiscalGestaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .gerenciarRegistro()
      .verifyModalTitle(GerirFiscalGestaoPage.gerenciarRegistroTitle)
      .closeModal();
  });
});

