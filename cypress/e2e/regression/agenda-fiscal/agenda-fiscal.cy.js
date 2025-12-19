import { AgendaFiscalPage } from '../../../support/pages';

describe('Agenda Fiscal', { tags: ['@regression', '@agenda-fiscal'] }, () => {
  beforeEach(() => {
    cy.login();
    AgendaFiscalPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    AgendaFiscalPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AgendaFiscalPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AgendaFiscalPage.viewTitle);
  });
});

