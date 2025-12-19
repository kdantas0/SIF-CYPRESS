import BasePage from './BasePage';

class MatrizPrioridadePage extends BasePage {
  path = '/matriz-prioridade';
  pageTitle = 'Pesquisar Matriz de Prioridade';
  createTitle = 'Criar Matriz de Prioridade';
  viewTitle = 'Visualizar Matriz de Prioridade';
  editTitle = 'Editar Matriz de Prioridade';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new MatrizPrioridadePage();

