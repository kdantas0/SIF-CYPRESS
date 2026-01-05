import BasePage from './BasePage';

class RemfiPage extends BasePage {
  path = '/remfi';
  pageTitle = 'Pesquisar REMFI';
  conferirTitle = 'Conferir REMFI';
  viewTitle = 'Visualizar Relatório REMFI';
  seletorSituacao = 'select[name="situacao"]';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
   
  conferirRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Conferir REMFI');
    cy.waitForPageLoad();
    return this;
  }

  
}

export default new RemfiPage();

