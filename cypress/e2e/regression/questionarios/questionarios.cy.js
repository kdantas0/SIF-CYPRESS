import { QuestionariosPage } from '../../../support/pages';

describe('Questionários', { tags: ['@regression', '@questionarios'] }, () => {
  beforeEach(() => {
    cy.login();
    QuestionariosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    QuestionariosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    QuestionariosPage.clickIncluir();
    QuestionariosPage.verifyTitle(QuestionariosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    QuestionariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(QuestionariosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    QuestionariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(QuestionariosPage.editTitle);
  });
});

