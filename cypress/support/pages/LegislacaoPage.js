import BasePage from './BasePage';

class LegislacaoPage extends BasePage {
  path = '/legislacao';
  pageTitle = 'Pesquisar Legislação';
  createTitle = 'Cadastrar Legislação';
  viewTitle = 'Visualizar Legislação';
  editTitle = 'Editar Legislação';
  deleteTitle = 'Exclusão de Registro';
  deleteAction = 'Remover o registro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new LegislacaoPage();

