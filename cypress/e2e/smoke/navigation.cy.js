describe('Smoke Test - Navegação Básica', { tags: ['@smoke'] }, () => {
  beforeEach(() => {
    cy.login();
  });

  const routes = [
    { path: '/', title: 'Destaques' },
    { path: '/perfil', title: 'Meu Perfil' },
    { path: '/agenda', title: 'Pesquisar Agenda' },
    { path: '/agenda-fiscal', title: 'Pesquisar Agenda Fiscal' },
    { path: '/demandas', title: 'Pesquisar Demandas' },
    { path: '/vistorias', title: 'Pesquisar Vistorias' },
    { path: '/gerir-autos', title: 'Pesquisar Autos' },
    { path: '/biblioteca', title: 'Pesquisar Biblioteca' },
    { path: '/usuarios', title: 'Pesquisar Usuários' },
    { path: '/eventos', title: 'Pesquisar Eventos' },
    { path: '/legislacao', title: 'Pesquisar Legislação' },
    { path: '/relatorios', title: 'Relatórios' },
    { path: '/servicos', title: 'Pesquisar Serviços' },
    { path: '/roteiros', title: 'Consultar Roteiro' },
    { path: '/questionarios', title: 'Pesquisar Questionários' },
    { path: '/turnos', title: 'Pesquisar Turnos' },
    { path: '/periodos', title: 'Pesquisar Períodos' },
    { path: '/decibelimetro', title: 'Decibelímetros' },
    { path: '/convenios', title: 'Pesquisar Convênios' },
    { path: '/componente-lei', title: 'Pesquisar Componente de Lei' },
    { path: '/boneca-escala', title: 'Pesquisar Boneca de Escala' },
    { path: '/escala-plantao', title: 'Pesquisar Escala de Plantão' },
    { path: '/plano-acao', title: 'Pesquisar Plano de Ação' },
    { path: '/matriz-prioridade', title: 'Pesquisar Matriz de Prioridade' },
    { path: '/modelos-escala', title: 'Pesquisar Modelos de Escala' },
    { path: '/abrangencia-atendimento', title: 'Pesquisar Abrangência de Atendimento' },
    { path: '/parametro-interno', title: 'Pesquisar Parâmetro Interno' },
    { path: '/gerir-publicacao', title: 'Pesquisar Lote' },
    { path: '/remfi', title: 'Pesquisar REMFI' },
    { path: '/atividades-fiscais', title: 'Pesquisar Atividades Fiscais' },
    { path: '/despacho-padrao', title: 'Pesquisar Despacho Padrão' },
    { path: '/gerir-fiscal-gestao', title: 'Gerir Fiscal' },
    { path: '/listar-escala-fiscal', title: 'Listar Escala Fiscal' },
    { path: '/palavras-equivalentes', title: 'Pesquisa de Palavras Equivalentes' },
    { path: '/parametros-gerir-demanda', title: 'Parâmetros para Gerir Demandas' },
    { path: '/parametrizar-atividade-escala', title: 'Parametrização de Atividade/Escala' },
    { path: '/parametrizar-componente-mnps', title: 'Parametrizar Componente MNPS' },
    { path: '/perguntas-respostas', title: 'Pesquisar Perguntas e Respostas' },
    { path: '/usuarios-impedimentos', title: 'Gerir Fiscal - Impedimento' },
    { path: '/biblioteca-assunto-tema', title: 'Pesquisar Relacionamento Assunto e Tema' },
    { path: '/roteiro-preenchimento', title: 'Roteiro' },
  ];

  routes.forEach(({ path, title }) => {
    it(`Deve acessar ${path} e exibir título ${title}`, () => {
      cy.visit(path);
      cy.waitForPageLoad();
      cy.verifyPageTitle(title);
    });
  });
});


