import BasePage from './BasePage';

class RoteirosPage extends BasePage {
  path = '/roteiros';
  pageTitle = 'Pesquisar Roteiros';
  createTitle = 'Criar Roteiro';
  viewTitle = 'Visualizar Roteiro';
  editTitle = 'Editar Roteiro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new RoteirosPage();

