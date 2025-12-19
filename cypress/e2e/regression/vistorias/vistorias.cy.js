import { VistoriasPage } from '../../../support/pages';

describe('Vistorias', { tags: ['@regression', '@vistorias'] }, () => {
  beforeEach(() => {
    cy.login();
    VistoriasPage.navigate();
  });

  it('Deve exibir página de listagem', () => {
    VistoriasPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    VistoriasPage
      .clickPesquisarBtn()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(VistoriasPage.viewTitle);
    
    VistoriasPage.clickVoltar();
  });

  it('Deve pesquisar vistoria expirada e acessar reativar', () => {
    VistoriasPage
      .selectSituacao('Expirada')
      .clickPesquisarBtn()
      .verifyTableHasData()
      .reativarVistoria()
      .verifyModalVisible('Reativar vistoria expirada');
    
    cy.get('.modal-footer button.btn-outline-secondary').contains('Cancelar').click({ force: true });
  });
});

