import { MatrizPrioridadePage } from '../../../support/pages';

describe('Matriz de Prioridade', { tags: ['@regression', '@matriz-prioridade'] }, () => {
  beforeEach(() => {
    cy.login();
    MatrizPrioridadePage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    MatrizPrioridadePage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    MatrizPrioridadePage
    .clickIncluir()
    .verifyTitle(MatrizPrioridadePage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    MatrizPrioridadePage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(MatrizPrioridadePage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    MatrizPrioridadePage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(MatrizPrioridadePage.editTitle)
      .clickVoltar();
  });
});

