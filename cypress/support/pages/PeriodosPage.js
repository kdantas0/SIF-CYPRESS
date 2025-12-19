import BasePage from './BasePage';

class PeriodosPage extends BasePage {
  path = '/periodos';
  pageTitle = 'Pesquisar Períodos';
  createTitle = 'Criar Período';
  viewTitle = 'Visualizar Período';
  editTitle = 'Editar Período';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new PeriodosPage();

