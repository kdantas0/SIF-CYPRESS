import { EventosPage } from '../../../support/pages';
//CORRIGIR-nao aparece os icones de visualizar e editar
describe('Eventos', { tags: ['@regression', '@eventos'] }, () => {
  beforeEach(() => {
    cy.login();
    EventosPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    EventosPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    EventosPage
    .clickIncluir()
    .verifyTitle(EventosPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    EventosPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(EventosPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    EventosPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(EventosPage.editTitle)
      .clickVoltar();
  });
});

