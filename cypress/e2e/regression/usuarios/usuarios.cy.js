import { UsuariosPage } from '../../../support/pages';

describe('Usuários', { tags: ['@regression', '@usuarios'] }, () => {
  beforeEach(() => {
    cy.login();
    UsuariosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    UsuariosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    UsuariosPage.clickIncluir();
    UsuariosPage.verifyTitle(UsuariosPage.createTitle);
  });

  it('Deve pesquisar e visualizar registro', () => {
    UsuariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(UsuariosPage.viewTitle);
  });

  it('Deve pesquisar e editar registro', () => {
    UsuariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(UsuariosPage.editTitle);
  });
});

