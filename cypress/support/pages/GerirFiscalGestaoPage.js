import BasePage from './BasePage';

class GerirFiscalGestaoPage extends BasePage {
  path = '/gerir-fiscal-gestao';
  pageTitle = 'Gerir Fiscal';
  gerenciarRegistroTitle = 'Gerir fiscal';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  gerenciarRegistro(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Gerenciar o registro');
    cy.waitForPageLoad();
    return this;
  }
}

export default new GerirFiscalGestaoPage();

