import { ParametrosGerirDemandaPage } from '../../../support/pages';

describe('Parâmetros para Gerir Demandas', { tags: ['@regression', '@parametros-gerir-demanda'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrosGerirDemandaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ParametrosGerirDemandaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametrosGerirDemandaPage
    .clickIncluir()
    .verifyTitle(ParametrosGerirDemandaPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrosGerirDemandaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrosGerirDemandaPage.viewTitle)
      .clickVoltar();
    
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrosGerirDemandaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrosGerirDemandaPage.editTitle)
      .clickVoltar();
  });


  it('Deve pesquisar e visualizar histórico', () => {
    ParametrosGerirDemandaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(ParametrosGerirDemandaPage.historicTitle)
      .clickVoltar();    
  });

});

