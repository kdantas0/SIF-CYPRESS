import { ParametrizarAtividadeEscalaPage } from '../../../support/pages';

describe('Parametrizar Atividade/Escala', { tags: ['@regression', '@parametrizar-atividade-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrizarAtividadeEscalaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ParametrizarAtividadeEscalaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametrizarAtividadeEscalaPage.clickIncluir();
    ParametrizarAtividadeEscalaPage.verifyTitle(ParametrizarAtividadeEscalaPage.createTitle);
    ParametrizarAtividadeEscalaPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrizarAtividadeEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrizarAtividadeEscalaPage.viewTitle);
    
    ParametrizarAtividadeEscalaPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrizarAtividadeEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrizarAtividadeEscalaPage.editTitle);
    
    ParametrizarAtividadeEscalaPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

