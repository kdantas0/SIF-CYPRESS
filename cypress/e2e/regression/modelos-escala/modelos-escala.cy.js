import { ModelosEscalaPage } from '../../../support/pages';

describe('Modelos de Escala', { tags: ['@regression', '@modelos-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    ModelosEscalaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ModelosEscalaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ModelosEscalaPage.clickIncluir();
    ModelosEscalaPage.verifyTitle(ModelosEscalaPage.createTitle);
    ModelosEscalaPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ModelosEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ModelosEscalaPage.viewTitle);
    
    ModelosEscalaPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ModelosEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ModelosEscalaPage.editTitle);
    
    ModelosEscalaPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

