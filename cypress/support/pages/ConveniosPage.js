import BasePage from './BasePage';

class ConveniosPage extends BasePage {
  path = '/convenios';
  pageTitle = 'Pesquisar Convênios';
  createTitle = 'Cadastrar Convênio';
  viewTitle = 'Visualizar Convênio';
  editTitle = 'Editar Convênio';
  historicTitle = 'Histórico do Convênio';
  deleteTitle = 'Exclusão de registro';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  } 


}

export default new ConveniosPage();

