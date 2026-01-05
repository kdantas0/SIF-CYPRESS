import { ModelosEscalaPage } from '../../../support/pages';

describe('Modelos de Escala', { tags: ['@regression', '@modelos-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    ModelosEscalaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ModelosEscalaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ModelosEscalaPage
    .clickIncluir()
    .verifyTitle(ModelosEscalaPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ModelosEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ModelosEscalaPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ModelosEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ModelosEscalaPage.editTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e visualizar histórico', () => {
    ModelosEscalaPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewHistoric()
      .verifyModalTitle(ModelosEscalaPage.historicTitle)
      .clickVoltar();
  });


});

