import BasePage from './BasePage';

class CadastroRelatoriosPage extends BasePage {
  path = '/relatorios';
  pageTitle = 'Relatórios';
  createTitle = 'Cadastro de Relatório';
  viewTitle = 'Visualizar Relatório';
  editTitle = 'Edição de Relatório';
  viewAction = 'Visualizar o relatório';
  editAction = 'Editar o relatório';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }


}

export default new CadastroRelatoriosPage();

