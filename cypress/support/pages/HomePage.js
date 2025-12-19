import BasePage from './BasePage';

class HomePage extends BasePage {
  path = '/';
  pageTitle = 'Destaques';

  navigate() {
    return this.visit(this.path);
  }

  verifyHomePage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new HomePage();

