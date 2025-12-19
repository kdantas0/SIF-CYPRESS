import { AbrangenciaAtendimentoPage } from '../../../support/pages';

describe('Abrangência de Atendimento', { tags: ['@regression', '@abrangencia-atendimento'] }, () => {
  beforeEach(() => {
    cy.login();
    AbrangenciaAtendimentoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    AbrangenciaAtendimentoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AbrangenciaAtendimentoPage.clickIncluir();
    AbrangenciaAtendimentoPage.verifyTitle(AbrangenciaAtendimentoPage.createTitle);
    AbrangenciaAtendimentoPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AbrangenciaAtendimentoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AbrangenciaAtendimentoPage.viewTitle);
    
    AbrangenciaAtendimentoPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    AbrangenciaAtendimentoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AbrangenciaAtendimentoPage.editTitle);
    
    AbrangenciaAtendimentoPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

