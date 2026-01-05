class BasePage {
  visit(path) {
    cy.visit(path, {
      timeout: 60000,
      failOnStatusCode: true,
      retryOnStatusCodeFailure: true,
      retryOnNetworkFailure: true
    });
    cy.waitForPageLoad();
    return this;
  }

  verifyTitle(title) {
    cy.verifyPageTitle(title);
    return this;
  }

  verifyModalTitle(title) {
    cy.verifyModalTitle(title);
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

  clickSalvar() {
    cy.clickButton('SALVAR');
    cy.waitForPageLoad();
    return this;
  }

  viewRecord(rowIndex = 1, actionTitle) {
    if (actionTitle) {
      cy.clickTableAction(rowIndex, actionTitle);
    } else {
      cy.clickTableAction(rowIndex, 'Visualizar o registro');
    }
    cy.waitForPageLoad();
    return this;
  }

  editRecord(rowIndex = 1, actionTitle) {
    if (actionTitle) {
      cy.clickTableAction(rowIndex, actionTitle);
    } else {
      cy.clickTableAction(rowIndex, 'Editar o registro');
    }
    cy.waitForPageLoad();
    return this;
  }


  deleteRecord(rowIndex = 1, actionTitle) {
    if (actionTitle) {
      cy.clickTableAction(rowIndex, actionTitle);
    } else {
      cy.clickTableAction(rowIndex, 'Excluir o registro');
    }
    return this;
  }

  cancelRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Cancelar o registro');
    return this;
  }

  viewHistoric(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Exibir o Histórico');
    cy.waitForPageLoad();
    return this;
  }

  verifyTableHasData() {
    cy.tableHasRows();
    return this;
  }

  selectOption(selector, value) {
    cy.selectOption(selector, value);
    return this;
  }

  fillInput(selector, value) {
    cy.fillInput(selector, value);
    return this;
  }

  fillSelect(selector, value) {
    cy.fillSelect(selector, value);
    return this;
  }

  closeModal() {
    cy.closeModal();
    return this;
  }

}

export default BasePage;

