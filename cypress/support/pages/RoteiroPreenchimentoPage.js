import BasePage from './BasePage';

class RoteiroPreenchimentoPage extends BasePage {
  path = '/roteiro-preenchimento';
  pageTitle = 'Roteiro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new RoteiroPreenchimentoPage();

