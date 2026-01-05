import { ServicosPage } from '../../../support/pages';
//quando roda com open nao aparece o botao visualizar e editar
describe('Serviços', { tags: ['@regression', '@servicos'] }, () => {
  beforeEach(() => {
    cy.login();
    ServicosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    ServicosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    ServicosPage
      .clickIncluir()
      .verifyTitle(ServicosPage.createTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    ServicosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord(1, ServicosPage.viewAction)
      .verifyTitle(ServicosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    ServicosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord(1, ServicosPage.editAction)
      .verifyTitle(ServicosPage.editTitle)
      .clickVoltar();
  });
});

