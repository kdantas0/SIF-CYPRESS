import BasePage from './BasePage';

class JornadaHabitualPage extends BasePage {
  pageTitle = 'Cadastrar Jornada Habitual';

  navigateWithId(id) {
    return this.visit(`/jornada-habitual/create/${id}`);
  }

  verifyCreatePage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new JornadaHabitualPage();

