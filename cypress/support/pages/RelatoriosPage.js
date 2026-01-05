import BasePage from './BasePage';

class RelatoriosPage extends BasePage {
  path = '/relatorios';
  pageTitle = 'Relatórios';
  deleteTitle = 'Exclusão de registro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  selectRelatorio(nome) {
    cy.contains(nome).click();
    cy.waitForPageLoad();
    return this;
  }
}

export default new RelatoriosPage();

