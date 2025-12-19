import { AtividadesFiscaisPage } from '../../../support/pages';

describe('Atividades Fiscais', { tags: ['@regression', '@atividades-fiscais'] }, () => {
  beforeEach(() => {
    cy.login();
    AtividadesFiscaisPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    AtividadesFiscaisPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AtividadesFiscaisPage.clickIncluir();
    AtividadesFiscaisPage.verifyTitle(AtividadesFiscaisPage.createTitle);
    AtividadesFiscaisPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AtividadesFiscaisPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AtividadesFiscaisPage.viewTitle);
    
    AtividadesFiscaisPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    AtividadesFiscaisPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AtividadesFiscaisPage.editTitle);
    
    AtividadesFiscaisPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

