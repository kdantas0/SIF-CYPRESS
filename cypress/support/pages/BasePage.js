class BasePage {
  visit(path) {
    cy.visit(path);
    cy.waitForPageLoad();
    return this;
  }

  verifyTitle(title) {
    cy.verifyPageTitle(title);
    return this;
  }

  clickPesquisar() {
    cy.clickButton('Pesquisar');
    cy.waitForPageLoad();
    return this;
  }

  clickIncluir() {
    cy.clickButton('Incluir');
    cy.waitForPageLoad();
    return this;
  }

  clickVoltar() {
    cy.clickVoltar();
    return this;
  }

  viewRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Visualizar o registro');
    cy.waitForPageLoad();
    return this;
  }

  editRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Editar o registro');
    cy.waitForPageLoad();
    return this;
  }

  deleteRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Excluir o registro');
    return this;
  }

  cancelRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Cancelar o registro');
    return this;
  }

  verifyTableHasData() {
    cy.tableHasRows();
    return this;
  }

  selectStatus(status) {
    cy.selectOption('select[name="status"]', status);
    return this;
  }

  closeModal() {
    cy.closeModal();
    return this;
  }

  verifyModalVisible(text) {
    cy.verifyModalVisible(text);
    return this;
  }
}

export default BasePage;

