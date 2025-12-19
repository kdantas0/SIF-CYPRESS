import BasePage from './BasePage';

class EscalaPlantaoPage extends BasePage {
  path = '/escala-plantao';
  pageTitle = 'Pesquisar Escala de Plantão';
  viewTitle = 'Visualizar Escala de Plantão';
  editTitle = 'Editar Escala de Plantão';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new EscalaPlantaoPage();

