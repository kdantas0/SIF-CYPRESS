import BasePage from './BasePage';

class RoteirosPage extends BasePage {
  path = '/roteiros';
  pageTitle = 'Consultar Roteiro';
  createTitle = 'Cadastrar Roteiro';
  viewTitle = 'Visualizar Roteiro';
  editTitle = 'Editar Roteiro';
  deleteTitle = 'Exclusão de Parametrização de Roteiro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new RoteirosPage();

