import { BonecaEscalaPage } from '../../../support/pages';

describe('Boneca de Escala', { tags: ['@regression', '@boneca-escala'] }, () => {
  beforeEach(() => {
    cy.login();
    BonecaEscalaPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    BonecaEscalaPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    BonecaEscalaPage
      .selectOption(BonecaEscalaPage.seletorStatus, 'Liberada')
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord(1, BonecaEscalaPage.viewAction)
      .verifyTitle(BonecaEscalaPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    BonecaEscalaPage
      .selectOption(BonecaEscalaPage.seletorStatus, 'Liberada')
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord(1, BonecaEscalaPage.editAction)
      .verifyTitle(BonecaEscalaPage.editTitle)
      .clickVoltar();
  });
});