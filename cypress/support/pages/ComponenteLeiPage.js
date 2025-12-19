import BasePage from './BasePage';

class ComponenteLeiPage extends BasePage {
  path = '/componente-lei';
  pageTitle = 'Pesquisar Componente de Lei';
  createTitle = 'Cadastrar Componente de Lei';
  viewTitle = 'Visualizar Componente de Lei';
  editTitle = 'Editar Componente de Lei';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ComponenteLeiPage();

