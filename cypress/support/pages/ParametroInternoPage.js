import BasePage from './BasePage';

class ParametroInternoPage extends BasePage {
  path = '/parametro-interno';
  pageTitle = 'Pesquisar Parâmetro Interno';
  createTitle = 'Cadastro de Parâmetros Internos';
  editTitle = 'Editar de Parâmetro Interno';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ParametroInternoPage();

