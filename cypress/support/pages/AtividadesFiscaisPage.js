import BasePage from './BasePage';

class AtividadesFiscaisPage extends BasePage {
  path = '/atividades-fiscais';
  pageTitle = 'Pesquisar Atividades Fiscais';
  createTitle = 'Cadastrar Atividade Fiscal';
  viewTitle = 'Visualizar Atividade Fiscal';
  editTitle = 'Editar Atividade Fiscal';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new AtividadesFiscaisPage();

