import BasePage from './BasePage';

class BonecaEscalaPage extends BasePage {
  path = '/boneca-escala';
  pageTitle = 'Pesquisar Boneca de Escala';
  viewTitle = 'Visualizar Boneca de Escala';
  editTitle = 'Alterar Boneca de Escala';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }

  selectStatusLiberada() {
    cy.get('select[name="status"]').select('Liberada');
    return this;
  }

  viewRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Visualizar boneca');
    cy.waitForPageLoad();
    return this;
  }

  editRecord(rowIndex = 1) {
    cy.clickTableAction(rowIndex, 'Editar boneca');
    cy.waitForPageLoad();
    return this;
  }
}

export default new BonecaEscalaPage();

