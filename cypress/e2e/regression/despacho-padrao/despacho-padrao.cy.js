import { DespachoPadraoPage } from '../../../support/pages';

describe('Despacho Padrão', { tags: ['@regression', '@despacho-padrao'] }, () => {
  beforeEach(() => {
    cy.login();
    DespachoPadraoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    DespachoPadraoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DespachoPadraoPage.clickIncluir();
    DespachoPadraoPage.verifyTitle(DespachoPadraoPage.createTitle);
    DespachoPadraoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DespachoPadraoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DespachoPadraoPage.viewTitle);
    
    DespachoPadraoPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DespachoPadraoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DespachoPadraoPage.editTitle);
    
    DespachoPadraoPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

