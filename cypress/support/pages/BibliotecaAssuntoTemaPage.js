import BasePage from './BasePage';

class BibliotecaAssuntoTemaPage extends BasePage {
  path = '/biblioteca-assunto-tema';
  pageTitle = 'Pesquisar Relacionamento Assunto e Tema';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new BibliotecaAssuntoTemaPage();

