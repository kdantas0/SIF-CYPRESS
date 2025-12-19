import { ParametroInternoPage } from '../../../support/pages';

describe('Parâmetro Interno', { tags: ['@regression', '@parametro-interno'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametroInternoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ParametroInternoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametroInternoPage.clickIncluir();
    ParametroInternoPage.verifyTitle(ParametroInternoPage.createTitle);
    ParametroInternoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametroInternoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametroInternoPage.editTitle);
    
    ParametroInternoPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

