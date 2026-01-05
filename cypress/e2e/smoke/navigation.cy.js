import { AbrangenciaAtendimentoPage } from "../../support/pages";

describe('Smoke Test - Navegação Básica', { tags: ['@smoke'] }, () => {
  beforeEach(() => {
    cy.login();
  });

  const routes = [
    { path: '/', title: 'Destaques' },
    { path: '/agenda', title: 'Pesquisar Agenda' },
    { path: '/agenda-fiscal', title: 'Pesquisar Agenda Fiscal' },
    { path: '/demandas', title: 'Pesquisar Demandas' },
    { path: '/vistorias', title: 'Pesquisar Vistorias' },
    { path: '/gerir-autos', title: 'Pesquisar Autos' },
    { path: '/biblioteca', title: 'Pesquisar Biblioteca' },
    { path: '/usuarios', title: 'Pesquisar Usuários' },
  ];

  routes.forEach(({ path, title }) => {
    it(`Deve acessar ${path} e exibir título ${title}`, () => {
      cy.visit(path);
      cy.waitForPageLoad();
      cy.verifyPageTitle(title);
    });
  });
});


