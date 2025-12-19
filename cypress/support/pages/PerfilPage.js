import BasePage from './BasePage';

class PerfilPage extends BasePage {
  path = '/perfil';
  pageTitle = 'Meu Perfil';

  navigate() {
    return this.visit(this.path);
  }

  verifyPerfilPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new PerfilPage();

