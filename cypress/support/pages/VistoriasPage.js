import BasePage from './BasePage';

class VistoriasPage extends BasePage {

  path = '/vistorias';
  pageTitle = 'Pesquisar Vistorias';
  viewTitle = 'Vistoria';
  reativarTitle = 'Reativar vistoria expirada';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  clickPesquisarBtn() {
    cy.scrollTo('bottom');
    cy.get('button.btn-success').filter(':visible').last().click({ force: true });
    cy.waitForPageLoad();
    return this;
  }

  reativarVistoria(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Reativar Vistoria');
    return this;
  }
}


export default new VistoriasPage();
