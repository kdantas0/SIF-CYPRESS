import BasePage from './BasePage';

class PerguntasRespostasPage extends BasePage {
  path = '/perguntas-respostas';
  pageTitle = 'Pesquisar Perguntas e Respostas';
  createTitle = 'Cadastrar Perguntas e Respostas';
  viewTitle = 'Visualizar Perguntas e Respostas';
  editTitle = 'Editar Perguntas e Respostas';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new PerguntasRespostasPage();

