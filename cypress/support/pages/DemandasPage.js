import BasePage from './BasePage';

class DemandasPage extends BasePage {
  path = '/demandas';
  pageTitle = 'Pesquisar Demandas';
  createTitle = 'Cadastrar Demanda';
  viewTitle = 'Visualizar Demandas';
  editTitle = 'Editar Demandas';
  deleteTitle = 'Exclusão de Demanda';
  gerirTitle = 'Gerir demanda';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  gerirDemanda(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Gerir demanda');
    cy.waitForPageLoad();
    return this;
  }
}

export default new DemandasPage();

