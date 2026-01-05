import { UsuariosPage } from '../../../support/pages';

describe('Usuários', { tags: ['@regression', '@usuarios'] }, () => {
  beforeEach(() => {
    cy.login();
    UsuariosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    UsuariosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    UsuariosPage
    .clickIncluir()
    .verifyTitle(UsuariosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    UsuariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(UsuariosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    UsuariosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(UsuariosPage.editTitle)
      .clickVoltar();
  });
});

