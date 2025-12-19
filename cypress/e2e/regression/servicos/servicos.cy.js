import { ServicosPage } from '../../../support/pages';

describe('Serviços', { tags: ['@regression', '@servicos'] }, () => {
  beforeEach(() => {
    cy.login();
    ServicosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ServicosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ServicosPage.clickIncluir();
    ServicosPage.verifyTitle(ServicosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    ServicosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ServicosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    ServicosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ServicosPage.editTitle);
  });
});

