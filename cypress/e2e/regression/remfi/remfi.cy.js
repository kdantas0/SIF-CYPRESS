import { RemfiPage } from '../../../support/pages';

describe('REMFI', { tags: ['@regression', '@remfi'] }, () => {
  beforeEach(() => {
    cy.login();
    RemfiPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    RemfiPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    RemfiPage
      .selectOption(RemfiPage.seletorSituacao, 'Liberado para edição')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(RemfiPage.viewTitle)
  });

  it('Deve pesquisar e conferir registro', () => {
    RemfiPage
      .selectOption(RemfiPage.seletorSituacao, 'Liberado para edição')
      .clickPesquisar()
      .verifyTableHasData()
      .conferirRecord()
      .verifyTitle(RemfiPage.conferirTitle)
      .clickVoltar();
  });

});

