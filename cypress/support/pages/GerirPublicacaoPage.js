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
}

export default new GerirPublicacaoPage();

