import BasePage from './BasePage';

class ParametrosGerirDemandaPage extends BasePage {
  path = '/parametros-gerir-demanda';
  pageTitle = 'Parâmetros para Gerir Demandas';
  createTitle = 'Cadastro de Parâmetros para Gerir Demandas';
  viewTitle = 'Visualizar Parâmetros para Gerir Demandas';
  editTitle = 'Edição de Parâmetros para Gerir Demandas';
  historicTitle = 'Histórico de Cadastro de Parâmetros';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new ParametrosGerirDemandaPage();

