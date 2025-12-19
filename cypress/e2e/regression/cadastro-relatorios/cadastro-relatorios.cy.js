import { CadastroRelatoriosPage } from '../../../support/pages';

describe('Cadastro de Relatórios', { tags: ['@regression', '@cadastro-relatorios'] }, () => {
  beforeEach(() => {
    cy.login();
    CadastroRelatoriosPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    CadastroRelatoriosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    CadastroRelatoriosPage.clickIncluir();
    CadastroRelatoriosPage.verifyTitle(CadastroRelatoriosPage.createTitle);
    CadastroRelatoriosPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    CadastroRelatoriosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(CadastroRelatoriosPage.viewTitle);
    
    CadastroRelatoriosPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    CadastroRelatoriosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(CadastroRelatoriosPage.editTitle);
    
    CadastroRelatoriosPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

