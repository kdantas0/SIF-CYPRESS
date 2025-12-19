import BasePage from './BasePage';

class LegislacaoPage extends BasePage {
  path = '/legislacao';
  pageTitle = 'Pesquisar Legislação';
  createTitle = 'Criar Legislação';
  viewTitle = 'Visualizar Legislação';
  editTitle = 'Editar Legislação';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new LegislacaoPage();

