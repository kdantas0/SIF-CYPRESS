import { PerguntasRespostasPage } from '../../../support/pages';

describe('Perguntas e Respostas', { tags: ['@regression', '@perguntas-respostas'] }, () => {
  beforeEach(() => {
    cy.login();
    PerguntasRespostasPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    PerguntasRespostasPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PerguntasRespostasPage.clickIncluir();
    PerguntasRespostasPage.verifyTitle(PerguntasRespostasPage.createTitle);
    PerguntasRespostasPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    PerguntasRespostasPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PerguntasRespostasPage.viewTitle);
    
    PerguntasRespostasPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PerguntasRespostasPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PerguntasRespostasPage.editTitle);
    
    PerguntasRespostasPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

