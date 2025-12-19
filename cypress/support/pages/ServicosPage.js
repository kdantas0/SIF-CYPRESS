import BasePage from './BasePage';

class ServicosPage extends BasePage {
  path = '/servicos';
  pageTitle = 'Pesquisar Serviços';
  createTitle = 'Criar Serviço';
  viewTitle = 'Visualizar Serviço';
  editTitle = 'Editar Serviço';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ServicosPage();

