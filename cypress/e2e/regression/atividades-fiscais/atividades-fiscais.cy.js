import { AtividadesFiscaisPage } from '../../../support/pages';
//verificar se no filtro precisa preencher
describe('Atividades Fiscais', { tags: ['@regression', '@atividades-fiscais'] }, () => {
  beforeEach(() => {
    cy.login();
    AtividadesFiscaisPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    AtividadesFiscaisPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AtividadesFiscaisPage
    .clickIncluir()
    .verifyTitle(AtividadesFiscaisPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AtividadesFiscaisPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AtividadesFiscaisPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    AtividadesFiscaisPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AtividadesFiscaisPage.editTitle)
      .clickVoltar();
  });
});

