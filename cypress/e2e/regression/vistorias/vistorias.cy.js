import { VistoriasPage } from '../../../support/pages';

describe('Vistorias', { tags: ['@regression', '@vistorias'] }, () => {
  beforeEach(() => {
    cy.login();
    VistoriasPage.navigate();
  });

  it('Deve exibir página de pesquisa', () => {
    VistoriasPage.verifyListPage();
  });

  it('Deve pesquisar e visualizar registro', () => {
    VistoriasPage
      .clickPesquisarBtn()
      .verifyTableHasData()
      .viewRecord()
      .verifyTitle(VistoriasPage.viewTitle)
      .clickVoltar();
  });

  it('Deve pesquisar vistoria expirada e acessar reativar', () => {
    VistoriasPage
      .selectOption('select[name="situacao_vistoria"]', 'Expirada')
      .clickPesquisarBtn()
      .verifyTableHasData()
      .reativarVistoria()
      .verifyModalTitle(VistoriasPage.reativarTitle)
      .closeModal();
    
   // cy.get('.modal-footer button.btn-outline-secondary').contains('Cancelar').click({ force: true });
  });
});

