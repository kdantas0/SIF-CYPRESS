import { ConveniosPage } from '../../../support/pages';

describe('Convênios', { tags: ['@regression', '@convenios'] }, () => {
  beforeEach(() => {
    cy.login();
    ConveniosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ConveniosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ConveniosPage.clickIncluir();
    ConveniosPage.verifyTitle(ConveniosPage.createTitle);
    ConveniosPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ConveniosPage.viewTitle);
    
    ConveniosPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ConveniosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ConveniosPage.editTitle);
    
    ConveniosPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

