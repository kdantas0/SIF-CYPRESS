import BasePage from './BasePage';

class DespachoPadraoPage extends BasePage {
  path = '/despacho-padrao';
  pageTitle = 'Pesquisar Despacho Padrão';
  createTitle = 'Cadastrar Despacho Padrão';
  viewTitle = 'Visualizar Despacho Padrão';
  editTitle = 'Editar  Despacho Padrão';
  historicTitle = 'Histórico do Despacho Padrão';

  navigate() {
    return this.visit(this.path);
  }

  verifyListPage() {
    return this.verifyTitle(this.pageTitle);
  }
}

export default new DespachoPadraoPage();

