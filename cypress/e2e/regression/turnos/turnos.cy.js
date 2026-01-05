import { TurnosPage } from '../../../support/pages';

describe('Turnos', { tags: ['@regression', '@turnos'] }, () => {
  beforeEach(() => {
    cy.login();
    TurnosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    TurnosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    TurnosPage
    .clickIncluir()
    .verifyTitle(TurnosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    TurnosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(TurnosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    TurnosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(TurnosPage.editTitle)      
      .clickVoltar();
  });


  it('Deve pesquisar e exibir histórico', () => {
    TurnosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(TurnosPage.historicTitle)
      .clickVoltar();
  });
});

