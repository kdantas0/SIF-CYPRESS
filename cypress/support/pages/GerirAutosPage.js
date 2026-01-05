import BasePage from './BasePage';

class GerirAutosPage extends BasePage {
  path = '/gerir-autos';
  pageTitle = 'Pesquisar Autos';
  viewTitle = 'Visualizar Autos';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  clickCodigoAuto(rowIndex = 1) {
    cy.get('table tbody tr')
      .eq(rowIndex)
      .find('td')
      .eq(1)
      .find('a')
      .click();
    cy.waitForPageLoad();
    return this;
  }


}

export default new GerirAutosPage();

