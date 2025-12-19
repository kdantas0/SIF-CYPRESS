import { ParametrosGerirDemandaPage } from '../../../support/pages';

describe('Parâmetros para Gerir Demandas', { tags: ['@regression', '@parametros-gerir-demanda'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrosGerirDemandaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ParametrosGerirDemandaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametrosGerirDemandaPage.clickIncluir();
    ParametrosGerirDemandaPage.verifyTitle(ParametrosGerirDemandaPage.createTitle);
    ParametrosGerirDemandaPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrosGerirDemandaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrosGerirDemandaPage.viewTitle);
    
    ParametrosGerirDemandaPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrosGerirDemandaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrosGerirDemandaPage.editTitle);
    
    ParametrosGerirDemandaPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

