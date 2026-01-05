import { DecibelimetroPage } from '../../../support/pages';

describe('Decibelímetro', { tags: ['@regression', '@decibelimetro'] }, () => {
  beforeEach(() => {
    cy.login();
    DecibelimetroPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    DecibelimetroPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    DecibelimetroPage
    .clickIncluir()
    .verifyTitle(DecibelimetroPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    DecibelimetroPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(DecibelimetroPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    DecibelimetroPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(DecibelimetroPage.editTitle)
      .clickVoltar();
  });
});

