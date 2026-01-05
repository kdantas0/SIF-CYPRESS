import BasePage from './BasePage';

class AbrangenciaAtendimentoPage extends BasePage {
  path = '/abrangencia-atendimento';
  pageTitle = 'Pesquisar Abrangência de Atendimento';
  createTitle = 'Criar Abrangência de Atendimento';
  viewTitle = 'Visualizar Abrangência de Atendimento';
  editTitle = 'Cadastrar Abrangência de Atendimento';
  seletorRegional = 'input[name="ids_regionais"]';
  
  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }


}

export default new AbrangenciaAtendimentoPage();

