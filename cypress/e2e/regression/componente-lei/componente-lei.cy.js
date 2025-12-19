import { ComponenteLeiPage } from '../../../support/pages';

describe('Componente de Lei', { tags: ['@regression', '@componente-lei'] }, () => {
  beforeEach(() => {
    cy.login();
    ComponenteLeiPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ComponenteLeiPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ComponenteLeiPage.clickIncluir();
    ComponenteLeiPage.verifyTitle(ComponenteLeiPage.createTitle);
    ComponenteLeiPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ComponenteLeiPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ComponenteLeiPage.viewTitle);
    
    ComponenteLeiPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ComponenteLeiPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ComponenteLeiPage.editTitle);
    
    ComponenteLeiPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

