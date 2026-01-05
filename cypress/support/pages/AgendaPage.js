import BasePage from './BasePage';

class AgendaPage extends BasePage {
  path = '/agenda';
  pageTitle = 'Pesquisar Agenda';
  createTitle = 'Criar Gerir Agenda';
  viewTitle = 'Visualizar Gerir Agenda';
  editTitle = 'Edição de Gerir Agenda';
  cancelTitle = 'Tem certeza que deseja cancelar a agenda?';
  seletorStatus = 'select[name="status"]';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

}

export default new AgendaPage();

