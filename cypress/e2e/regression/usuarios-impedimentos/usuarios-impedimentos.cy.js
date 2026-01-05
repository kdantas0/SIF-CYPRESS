/*
import { UsuariosImpedimentosPage } from '../../../support/pages';

describe('Usuários Impedimentos', { tags: ['@regression', '@usuarios-impedimentos'] }, () => {
  beforeEach(() => {
    cy.login();
    UsuariosImpedimentosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    UsuariosImpedimentosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    UsuariosImpedimentosPage.clickIncluir();
    UsuariosImpedimentosPage.verifyTitle(UsuariosImpedimentosPage.createTitle);
    UsuariosImpedimentosPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    UsuariosImpedimentosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(UsuariosImpedimentosPage.viewTitle);
    
    UsuariosImpedimentosPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    UsuariosImpedimentosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(UsuariosImpedimentosPage.editTitle);
    
    UsuariosImpedimentosPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

*/