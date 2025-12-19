import BasePage from './BasePage';

class EventosPage extends BasePage {
  path = '/eventos';
  pageTitle = 'Pesquisar Eventos';
  createTitle = 'Criar Evento';
  viewTitle = 'Visualizar Evento';
  editTitle = 'Editar Evento';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new EventosPage();

