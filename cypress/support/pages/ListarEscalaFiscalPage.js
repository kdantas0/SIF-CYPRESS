import BasePage from './BasePage';

class ListarEscalaFiscalPage extends BasePage {
  path = '/listar-escala-fiscal';
  pageTitle = 'Listar Escala Fiscal';
  viewTitle = 'Visualizar Escala Fiscal';
  seletorDataInicio = 'input[name="data_inicio"]';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  selectDataInicio(dataInicial) {
    cy.get('input[name="data_inicio"]').type(dataInicial);
    return this;
  }
}

export default new ListarEscalaFiscalPage();

