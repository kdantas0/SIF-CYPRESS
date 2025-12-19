import BasePage from './BasePage';

class ListarEscalaFiscalPage extends BasePage {
  path = '/listar-escala-fiscal';
  pageTitle = 'Listar Escala Fiscal';
  viewTitle = 'Visualizar Escala Fiscal';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ListarEscalaFiscalPage();

