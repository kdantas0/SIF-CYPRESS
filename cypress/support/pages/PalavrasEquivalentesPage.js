import BasePage from './BasePage';

class PalavrasEquivalentesPage extends BasePage {
  path = '/palavras-equivalentes';
  pageTitle = 'Pesquisa de Palavras Equivalentes';
  createTitle = 'Cadastro de Palavras Equivalentes';
  editTitle = 'Edição de Palavras Equivalentes';
  deleteTitle = 'Exclusão de registro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new PalavrasEquivalentesPage();

