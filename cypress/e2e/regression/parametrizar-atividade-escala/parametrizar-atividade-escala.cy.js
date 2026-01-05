import { ParametrizarAtividadeEscalaPage } from '../../../support/pages';

describe('Parametrizar Atividade/Escala', { tags: ['@regression', '@parametrizar-atividade-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrizarAtividadeEscalaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ParametrizarAtividadeEscalaPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrizarAtividadeEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrizarAtividadeEscalaPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrizarAtividadeEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrizarAtividadeEscalaPage.editTitle)
      .clickVoltar();
  });
});

