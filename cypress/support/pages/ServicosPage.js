import BasePage from './BasePage';

class ServicosPage extends BasePage {
  path = '/servicos';
  pageTitle = 'Pesquisar Serviços';
  createTitle = 'Cadastrar Serviço';
  viewTitle = 'Visualizar Serviços';
  editTitle = 'Editar Serviço';
  viewAction = 'Visualizar';
  editAction = 'Editar';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

}

export default new ServicosPage();

