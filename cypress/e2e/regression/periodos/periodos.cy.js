import { PeriodosPage } from '../../../support/pages';

describe('Períodos', { tags: ['@regression', '@periodos'] }, () => {
  beforeEach(() => {
    cy.login();
    PeriodosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    PeriodosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PeriodosPage.clickIncluir();
    PeriodosPage.verifyTitle(PeriodosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    PeriodosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PeriodosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    PeriodosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PeriodosPage.editTitle);
  });
});

