import { AgendaPage } from '../../../support/pages';

describe('Agenda', { tags: ['@regression', '@agenda'] }, () => {
  beforeEach(() => {
    cy.login();
    AgendaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    AgendaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AgendaPage.clickIncluir();
    AgendaPage.verifyTitle(AgendaPage.createTitle);
   
  });

  it('Deve pesquisar e visualizar registro', () => {
    AgendaPage
    .selectOption(AgendaPage.seletorStatus, 'Agendada')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AgendaPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    AgendaPage
      .selectOption(AgendaPage.seletorStatus, 'Agendada')
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AgendaPage.editTitle)
      .clickVoltar();
    });

  it('Deve pesquisar e cancelar registro', () => {
    AgendaPage
      .selectOption(AgendaPage.seletorStatus, 'Agendada')
      .clickPesquisar()
      .verifyTableHasData()
      .cancelRecord()
      .verifyModalTitle(AgendaPage.cancelTitle)
      .closeModal();
  });
});

