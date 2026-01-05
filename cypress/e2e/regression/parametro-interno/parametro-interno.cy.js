import { ParametroInternoPage } from '../../../support/pages';

describe('Parâmetro Interno', { tags: ['@regression', '@parametro-interno'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametroInternoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ParametroInternoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametroInternoPage
    .clickIncluir()
    .verifyTitle(ParametroInternoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametroInternoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametroInternoPage.editTitle)
      .clickVoltar();
  });
});

