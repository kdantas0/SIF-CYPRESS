import BasePage from './BasePage';

class UsuariosPage extends BasePage {
  path = '/usuarios';
  pageTitle = 'Pesquisar Usuários';
  createTitle = 'Criar Usuário';
  viewTitle = 'Visualizar Usuário';
  editTitle = 'Editar Usuário';
  historicTitle = 'Histórico do Usuário';
  deleteTitle = 'Exclusão de Usuário';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new UsuariosPage();

