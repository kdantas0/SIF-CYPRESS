import { ListarEscalaFiscalPage } from '../../../support/pages';

describe('Listar Escala Fiscal', { tags: ['@regression', '@listar-escala-fiscal'] }, () => {
  beforeEach(() => {
    cy.login();
    ListarEscalaFiscalPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ListarEscalaFiscalPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ListarEscalaFiscalPage
      .fillInput(ListarEscalaFiscalPage.seletorDataInicio, '2025-03-15')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ListarEscalaFiscalPage.viewTitle)
      .clickVoltar();
  });
});

