import { QuestionariosPage } from '../../../support/pages';

describe('Questionários', { tags: ['@regression', '@questionarios'] }, () => {
  beforeEach(() => {
    cy.login();
    QuestionariosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    QuestionariosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    QuestionariosPage
    .clickIncluir()
    .verifyTitle(QuestionariosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    QuestionariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
     .verifyTitle(QuestionariosPage.viewTitle)
     .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    QuestionariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(QuestionariosPage.editTitle)
      .clickVoltar();
  });


  it('Deve pesquisar e excluir registro', () => {
    QuestionariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .deleteRecord()
      .verifyModalTitle(QuestionariosPage.deleteTitle)
      .closeModal();
  });
});

