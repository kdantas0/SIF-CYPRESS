import { GerirPublicacaoPage } from '../../../support/pages';
//so funciona quando roda separado only
describe('Gerir Publicação', { tags: ['@regression', '@gerir-publicacao'] }, () => {
  beforeEach(() => {
    cy.login();
    GerirPublicacaoPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    GerirPublicacaoPage.verifyListPage();
  });

  it('Deve acessar tela Criar Lote ', () => {
    GerirPublicacaoPage
    .clickCriarLote()
    .verifyTitle(GerirPublicacaoPage.createTitle)
    .clickVoltar();
  });

  it('Deve pesquisar e visualizar registro', () => {
    GerirPublicacaoPage
      .clickPesquisar()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(GerirPublicacaoPage.viewTitle)
      .clickVoltar();
  });
});

