import { EscalaPlantaoPage } from '../../../support/pages';

describe('Escala de Plantão', { tags: ['@regression', '@escala-plantao'] }, () => {
  beforeEach(() => {
    cy.login();
    EscalaPlantaoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    EscalaPlantaoPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    EscalaPlantaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(EscalaPlantaoPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar e editar registro', () => {
    EscalaPlantaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .editRecord()
      .verifyTitle(EscalaPlantaoPage.editTitle)
      .clickVoltar();
  });
});

