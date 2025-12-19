import { AgendaPage } from '../../../support/pages';

describe('Agenda', { tags: ['@regression', '@agenda'] }, () => {
  beforeEach(() => {
    cy.login();
    AgendaPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    AgendaPage.verifyListPage();
  });

  it('Deve acessar tela de Incluir', () => {
    AgendaPage.clickIncluir();
    AgendaPage.verifyTitle(AgendaPage.createTitle);
    AgendaPage.clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    AgendaPage
      .selectStatusAgendada()
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(AgendaPage.viewTitle);
    
    cy.contains('button', 'VOLTAR').click();
  });

  it('Deve pesquisar e editar registro', () => {
    AgendaPage
      .selectStatusAgendada()
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(AgendaPage.editTitle);
  });

  it('Deve exibir modal de cancelamento', () => {
    AgendaPage
      .selectStatusAgendada()
      .clickPesquisar()
      .verifyTableHasData()
      .cancelRecord()
      .verifyModalVisible('Tem certeza que deseja cancelar a agenda?')
      .closeModal();
  });
});

