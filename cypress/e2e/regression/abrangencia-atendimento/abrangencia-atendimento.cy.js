import { AbrangenciaAtendimentoPage } from '../../../support/pages';

describe('Abrangência de Atendimento', { tags: ['@regression', '@abrangencia-atendimento'] }, () => {
  beforeEach(() => {
    cy.login();
    AbrangenciaAtendimentoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    AbrangenciaAtendimentoPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AbrangenciaAtendimentoPage
    .clickIncluir()
    .verifyTitle(AbrangenciaAtendimentoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AbrangenciaAtendimentoPage
      .fillSelect(AbrangenciaAtendimentoPage.seletorRegional, 'Todas')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AbrangenciaAtendimentoPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    AbrangenciaAtendimentoPage
      .fillSelect(AbrangenciaAtendimentoPage.seletorRegional, 'Todas')
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AbrangenciaAtendimentoPage.editTitle)
      .clickVoltar();
  });
});

