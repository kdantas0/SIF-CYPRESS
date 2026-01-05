import BasePage from './BasePage';

class GerirPublicacaoPage extends BasePage {
  path = '/gerir-publicacao';
  pageTitle = 'Pesquisar Lote';
  createTitle = 'Criar Lote';
  viewTitle = 'Visualizar Lote';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  clickCriarLote() {
    cy.clickButton('Criar Lote');
    cy.waitForPageLoad();
    return this;
  }
}

export default new GerirPublicacaoPage();

