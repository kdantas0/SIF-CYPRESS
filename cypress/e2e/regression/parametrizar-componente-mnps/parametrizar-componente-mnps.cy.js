import { ParametrizarComponenteMnpsPage } from '../../../support/pages';

describe('Parametrizar Componente MNPS', { tags: ['@regression', '@parametrizar-componente-mnps'] }, () => {
  beforeEach(() => {
    cy.login();
    ParametrizarComponenteMnpsPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    ParametrizarComponenteMnpsPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ParametrizarComponenteMnpsPage.clickIncluir();
    ParametrizarComponenteMnpsPage.verifyTitle(ParametrizarComponenteMnpsPage.createTitle);
    ParametrizarComponenteMnpsPage.clickVoltar();
    cy.confirmModalVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ParametrizarComponenteMnpsPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(ParametrizarComponenteMnpsPage.viewTitle);
    
    ParametrizarComponenteMnpsPage.clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ParametrizarComponenteMnpsPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(ParametrizarComponenteMnpsPage.editTitle);
    
    ParametrizarComponenteMnpsPage.clickVoltar();
    cy.confirmModalVoltar();
  });
});

