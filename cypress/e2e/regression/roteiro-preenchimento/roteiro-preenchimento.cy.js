import { RoteiroPreenchimentoPage } from '../../../support/pages';

describe('Roteiro Preenchimento', { tags: ['@regression', '@roteiro-preenchimento'] }, () => {
  beforeEach(() => {
    cy.login();
    RoteiroPreenchimentoPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    RoteiroPreenchimentoPage.verifyListPage();
  });

  it('Deve pesquisar registros', () => {
    RoteiroPreenchimentoPage
      .clickPesquisar()
      .verifyTableHasData();
  });
});

