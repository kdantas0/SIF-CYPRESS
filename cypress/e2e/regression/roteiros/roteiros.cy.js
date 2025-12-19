import { RoteirosPage } from '../../../support/pages';

describe('Roteiros', { tags: ['@regression', '@roteiros'] }, () => {
  beforeEach(() => {
    cy.login();
    RoteirosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    RoteirosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    RoteirosPage.clickIncluir();
    RoteirosPage.verifyTitle(RoteirosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    RoteirosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(RoteirosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    RoteirosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(RoteirosPage.editTitle);
  });
});

