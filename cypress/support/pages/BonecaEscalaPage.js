import BasePage from './BasePage';

class BonecaEscalaPage extends BasePage {
  path = '/boneca-escala';
  pageTitle = 'Pesquisar Boneca de Escala';
  viewTitle = 'Visualizar Boneca de Escala';
  editTitle = 'Alterar Boneca de Escala';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new BonecaEscalaPage();

