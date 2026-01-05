import { PeriodosPage } from '../../../support/pages';

describe('Períodos', { tags: ['@regression', '@periodos'] }, () => {
  beforeEach(() => {
    cy.login();
    PeriodosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    PeriodosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PeriodosPage
    .clickIncluir()
    .verifyTitle(PeriodosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    PeriodosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PeriodosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PeriodosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PeriodosPage.editTitle)
      .clickVoltar();
  });
});

