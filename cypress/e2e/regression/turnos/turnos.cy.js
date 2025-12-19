import { TurnosPage } from '../../../support/pages';

describe('Turnos', { tags: ['@regression', '@turnos'] }, () => {
  beforeEach(() => {
    cy.login();
    TurnosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    TurnosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    TurnosPage.clickIncluir();
    TurnosPage.verifyTitle(TurnosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    TurnosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(TurnosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    TurnosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(TurnosPage.editTitle);
  });
});

