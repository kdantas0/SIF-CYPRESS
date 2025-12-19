import { LegislacaoPage } from '../../../support/pages';

describe('Legislação', { tags: ['@regression', '@legislacao'] }, () => {
  beforeEach(() => {
    cy.login();
    LegislacaoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    LegislacaoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    LegislacaoPage.clickIncluir();
    LegislacaoPage.verifyTitle(LegislacaoPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    LegislacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(LegislacaoPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    LegislacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(LegislacaoPage.editTitle);
  });
});

