import BasePage from './BasePage';

class ParametrizarComponenteMnpsPage extends BasePage {
  path = '/parametrizar-componente-mnps';
  pageTitle = 'Parametrizar Componente MNPS';
  createTitle = 'Cadastro de Parametrização Componente de MNPS';
  viewTitle = 'Visualizar Parametrização Componente de MNPS';
  editTitle = 'Edição de Parametrização Componente de MNPS';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  selectStatusMNPS() {
    cy.get('select[name="status"]:not([disabled])')
    .select('0'); // Todos 
    return this;
  }


}

export default new ParametrizarComponenteMnpsPage();

