import BasePage from './BasePage';

class DecibelimetroPage extends BasePage {
  path = '/decibelimetro';
  pageTitle = 'Decibelímetros';
  createTitle = 'Cadastro de Decibelímetro';
  viewTitle = 'Visualizar Decibelímetro';
  editTitle = 'Editar Decibelímetro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new DecibelimetroPage();

