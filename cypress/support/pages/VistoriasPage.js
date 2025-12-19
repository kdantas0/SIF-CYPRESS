import BasePage from './BasePage';

class VistoriasPage extends BasePage {
  path = '/vistorias';
  pageTitle = 'Pesquisar Vistorias';
  viewTitle = 'Vistoria';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  clickPesquisarBtn() {
    cy.scrollTo('bottom');
    cy.get('button.btn-success').filter(':visible').last().click({ force: true });
    cy.waitForPageLoad();
    return this;
  }

  selectSituacao(situacao) {
    cy.get('select[name="situacao_vistoria"]').select(situacao);
    return this;
  }

  reativarVistoria(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Reativar Vistoria');
    return this;
  }
}

export default new VistoriasPage();

