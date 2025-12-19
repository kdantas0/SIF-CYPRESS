import { EventosPage } from '../../../support/pages';

describe('Eventos', { tags: ['@regression', '@eventos'] }, () => {
  beforeEach(() => {
    cy.login();
    EventosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    EventosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    EventosPage.clickIncluir();
    EventosPage.verifyTitle(EventosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    EventosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(EventosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    EventosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(EventosPage.editTitle);
  });
});

