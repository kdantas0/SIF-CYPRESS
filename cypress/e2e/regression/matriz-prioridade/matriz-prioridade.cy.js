import { MatrizPrioridadePage } from '../../../support/pages';

describe('Matriz de Prioridade', { tags: ['@regression', '@matriz-prioridade'] }, () => {
  beforeEach(() => {
    cy.login();
    MatrizPrioridadePage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    MatrizPrioridadePage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    MatrizPrioridadePage.clickIncluir();
    MatrizPrioridadePage.verifyTitle(MatrizPrioridadePage.createTitle);
    MatrizPrioridadePage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    MatrizPrioridadePage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(MatrizPrioridadePage.viewTitle);
    
    MatrizPrioridadePage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    MatrizPrioridadePage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(MatrizPrioridadePage.editTitle);
    
    MatrizPrioridadePage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

