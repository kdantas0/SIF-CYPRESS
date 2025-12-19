import { ListarEscalaFiscalPage } from '../../../support/pages';

describe('Listar Escala Fiscal', { tags: ['@regression', '@listar-escala-fiscal'] }, () => {
  beforeEach(() => {
    cy.login();
    ListarEscalaFiscalPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ListarEscalaFiscalPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ListarEscalaFiscalPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ListarEscalaFiscalPage.viewTitle);
    
    ListarEscalaFiscalPage.clickVoltar();
  });
});

