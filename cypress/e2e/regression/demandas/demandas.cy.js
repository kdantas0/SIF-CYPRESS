import { DemandasPage } from '../../../support/pages';

describe('Demandas', { tags: ['@regression', '@demandas'] }, () => {
  beforeEach(() => {
    cy.login();
    DemandasPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    DemandasPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DemandasPage.clickIncluir();
    DemandasPage.verifyTitle(DemandasPage.createTitle);
    DemandasPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DemandasPage.viewTitle);
    
    DemandasPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DemandasPage.editTitle);
    
    DemandasPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve exibir modal de exclusão', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalVisible('Exclusão de Demanda')
      .closeModal();
  });

  it('Deve acessar Gerir Demanda', () => {
    DemandasPage
      .clickPesquisar()
      .verifyTableHasData()
      .gerirDemanda();
    
    cy.contains('Gerir demanda').should('be.visible');
  });
});

