import BasePage from './BasePage';

class AgendaPage extends BasePage {
  path = '/agenda';
  pageTitle = 'Pesquisar Agenda';
  createTitle = 'Criar Gerir Agenda';
  viewTitle = 'Visualizar Gerir Agenda';
  editTitle = 'Edição de Gerir Agenda';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  selectStatusAgendada() {
    cy.get('select[name="status"]').select('Agendada');
    return this;
  }
}

export default new AgendaPage();

