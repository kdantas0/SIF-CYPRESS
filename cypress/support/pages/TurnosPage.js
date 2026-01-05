import BasePage from './BasePage';

class TurnosPage extends BasePage {
  path = '/turnos';
  pageTitle = 'Pesquisar Turnos';
  createTitle = 'Cadastrar Turno';
  viewTitle = 'Visualizar Turno';
  editTitle = 'Editar Turno';
  historicTitle = 'Histórico do Turno';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new TurnosPage();

