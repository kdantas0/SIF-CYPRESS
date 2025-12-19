import { RemfiPage } from '../../../support/pages';

describe('REMFI', { tags: ['@regression', '@remfi'] }, () => {
  beforeEach(() => {
    cy.login();
    RemfiPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    RemfiPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    RemfiPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(RemfiPage.viewTitle);
  });

  it('Deve pesquisar e conferir registro', () => {
    RemfiPage
      .clickPesquisar()
      .verifyTableHasData()
      .conferirRecord()
      .verifyTitle(RemfiPage.conferirTitle);
    
    RemfiPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

