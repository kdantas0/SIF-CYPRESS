import BasePage from './BasePage';

class PlanoAcaoPage extends BasePage {
  path = '/plano-acao';
  pageTitle = 'Pesquisar Plano de Ação';
  createTitle = 'Criar Plano de Ação';
  viewTitle = 'Visualizar Plano de Ação';
  editTitle = 'Editar Plano de Ação';
  copyTitle = 'Copiar Plano de Ação';
  historicTitle = 'Histórico do Plano de Ação';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  copyRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Copiar o registro');
    cy.waitForPageLoad();
    return this;
  }
}

export default new PlanoAcaoPage();

