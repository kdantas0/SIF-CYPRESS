import { DecibelimetroPage } from '../../../support/pages';

describe('Decibelímetro', { tags: ['@regression', '@decibelimetro'] }, () => {
  beforeEach(() => {
    cy.login();
    DecibelimetroPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    DecibelimetroPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DecibelimetroPage.clickIncluir();
    DecibelimetroPage.verifyTitle(DecibelimetroPage.createTitle);
    DecibelimetroPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DecibelimetroPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DecibelimetroPage.viewTitle);
    
    DecibelimetroPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DecibelimetroPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DecibelimetroPage.editTitle);
    
    DecibelimetroPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

