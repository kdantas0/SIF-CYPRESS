import BasePage from './BasePage';

class QuestionariosPage extends BasePage {
  path = '/questionarios';
  pageTitle = 'Pesquisar Questionários';
  createTitle = 'Criar Questionário';
  viewTitle = 'Visualizar Questionário';
  editTitle = 'Editar Questionário';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new QuestionariosPage();

