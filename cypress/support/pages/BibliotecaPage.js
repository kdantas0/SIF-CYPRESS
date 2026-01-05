import BasePage from './BasePage';

class BibliotecaPage extends BasePage {
  path = '/biblioteca';
  pageTitle = 'Pesquisar Biblioteca';
  viewTitle = 'Visualizar Item da Biblioteca';
  editTitle = 'Editar Item de Biblioteca';
seletorBiblioteca = 'input[name="ids"]';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

}

export default new BibliotecaPage();
