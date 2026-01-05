import { PerguntasRespostasPage } from '../../../support/pages';

describe('Perguntas e Respostas', { tags: ['@regression', '@perguntas-respostas'] }, () => {
  beforeEach(() => {
    cy.login();
    PerguntasRespostasPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    PerguntasRespostasPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    PerguntasRespostasPage
    .clickIncluir()
    .verifyTitle(PerguntasRespostasPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    PerguntasRespostasPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(PerguntasRespostasPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    PerguntasRespostasPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(PerguntasRespostasPage.editTitle)
      .clickVoltar();
  });
});

