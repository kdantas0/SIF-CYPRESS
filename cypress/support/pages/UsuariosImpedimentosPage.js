import BasePage from './BasePage';

class UsuariosImpedimentosPage extends BasePage {
  path = '/usuarios-impedimentos';
  pageTitle = 'Gerir Fiscal - Impedimento';
  createTitle = 'Cadastrar Impedimento';
  viewTitle = 'Visualizar Impedimento';
  editTitle = 'Editar Impedimento';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new UsuariosImpedimentosPage();

