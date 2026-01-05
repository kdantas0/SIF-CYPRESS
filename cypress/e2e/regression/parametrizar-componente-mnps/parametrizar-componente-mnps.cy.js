import { ParametrizarComponenteMnpsPage } from '../../../support/pages';

describe('Parametrizar Componente MNPS', { tags: ['@regression', '@parametrizar-componente-mnps'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrizarComponenteMnpsPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ParametrizarComponenteMnpsPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametrizarComponenteMnpsPage
    .clickIncluir()
    .verifyTitle(ParametrizarComponenteMnpsPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrizarComponenteMnpsPage
      .selectStatusMNPS()
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrizarComponenteMnpsPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrizarComponenteMnpsPage
      .selectStatusMNPS()
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrizarComponenteMnpsPage.editTitle)
      .clickVoltar();
  });
});

