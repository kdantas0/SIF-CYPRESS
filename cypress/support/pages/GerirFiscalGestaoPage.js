import BasePage from './BasePage';

class GerirFiscalGestaoPage extends BasePage {
  path = '/gerir-fiscal-gestao';
  pageTitle = 'Gerir Fiscal';
  transferirTitle = 'Transferir Agenda';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  transferirAgenda(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Transferir Agenda');
    cy.waitForPageLoad();
    return this;
  }
}

export default new GerirFiscalGestaoPage();

