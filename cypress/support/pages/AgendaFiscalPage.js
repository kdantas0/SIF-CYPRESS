import BasePage from './BasePage';

class AgendaFiscalPage extends BasePage {
  path = '/agenda-fiscal';
  pageTitle = 'Pesquisar Agenda Fiscal';
  viewTitle = 'Visualizar Agenda Fiscal';
  seletorStatusAgenda = 'select[name="agenda_status"]';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
 
}

export default new AgendaFiscalPage();

