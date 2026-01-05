import BasePage from './BasePage';

class ModelosEscalaPage extends BasePage {
  path = '/modelos-escala';
  pageTitle = 'Pesquisar Modelos de Escala';
  createTitle = 'Cadastrar Modelos de Escala';
  viewTitle = 'Visualizar Modelo de Escala';
  editTitle = 'Editar Modelo de Escala';
historicTitle = 'Histórico do Modelo de Escala';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ModelosEscalaPage();

