import { CadastroRelatoriosPage } from '../../../support/pages';

describe('Cadastro de Relatórios', { tags: ['@regression', '@cadastro-relatorios'] }, () => {
  beforeEach(() => {
    cy.login();
    CadastroRelatoriosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    CadastroRelatoriosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    CadastroRelatoriosPage
    .clickIncluir()
    .verifyTitle(CadastroRelatoriosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    CadastroRelatoriosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord(1, CadastroRelatoriosPage.viewAction)
      .verifyTitle(CadastroRelatoriosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    CadastroRelatoriosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord(1, CadastroRelatoriosPage.editAction)
      .verifyTitle(CadastroRelatoriosPage.editTitle)  
      .clickVoltar();
  });
});

