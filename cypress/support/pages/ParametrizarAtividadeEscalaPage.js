import BasePage from './BasePage';

class ParametrizarAtividadeEscalaPage extends BasePage {
  path = '/parametrizar-atividade-escala';
  pageTitle = 'Parametrização de Atividade/Escala';
  createTitle = 'Cadastrar Parametrização de Atividade/Escala';
  viewTitle = 'Visualizar Parametrização de Atividade/Escala';
  editTitle = 'Editar Parametrização de Atividade/Escala';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ParametrizarAtividadeEscalaPage();

