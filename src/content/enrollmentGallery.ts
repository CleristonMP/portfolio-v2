import { technicalShot } from './technicalShot';
import type { GalleryCategory } from './contracts';
const shot = technicalShot('webmatriculas');
export const enrollmentApplication = [
  shot(
    'wm-login',
    { pt: 'Acesso', en: 'Sign in' },
    {
      pt: 'O acesso ao painel começa com o e-mail e a senha do usuário.',
      en: 'Users enter their email and password to access the dashboard.',
    },
    {
      pt: 'Formulário de login ao lado de uma ilustração.',
      en: 'Login form beside an illustration.',
    },
  ),
  shot(
    'wm-admin',
    { pt: 'Painel', en: 'Dashboard' },
    {
      pt: 'Após o login, o menu lateral dá acesso à gestão de turmas, alunos e usuários.',
      en: 'After sign-in, the sidebar provides access to classes, students and users.',
    },
    {
      pt: 'Painel administrativo com menu e mensagem de boas-vindas.',
      en: 'Admin dashboard with a menu and welcome message.',
    },
  ),
  shot(
    'wm-classes',
    { pt: 'Turmas', en: 'Classes' },
    {
      pt: 'Cada cartão identifica uma turma e oferece ações para gerenciar o cadastro.',
      en: 'Each card identifies a class and provides actions to manage its record.',
    },
    {
      pt: 'Quatro cartões de turmas e botão de cadastro.',
      en: 'Four class cards and a button to add a class.',
    },
  ),
  shot(
    'wm-class-form',
    { pt: 'Nova turma', en: 'New class' },
    {
      pt: 'O formulário reúne os campos de identificação da turma antes de salvar o cadastro.',
      en: 'The form collects class details before saving the record.',
    },
    {
      pt: 'Cadastro de turma com campos e ações de confirmação e cancelamento.',
      en: 'Class form with fields and controls to confirm or cancel.',
    },
  ),
  shot(
    'wm-class-details',
    { pt: 'Alunos da turma', en: 'Class roster' },
    {
      pt: 'A tabela reúne os alunos da turma selecionada para consulta e impressão da lista.',
      en: 'The table shows students in the selected class so the roster can be reviewed and printed.',
    },
    {
      pt: 'Lista de alunos abaixo do nome da turma e do controle de impressão.',
      en: 'Student table below the class name and print control.',
    },
  ),
  shot(
    'wm-students',
    { pt: 'Busca de alunos', en: 'Student search' },
    {
      pt: 'A busca acima dos cartões ajuda a localizar o cadastro de um aluno.',
      en: 'The search field above the cards helps locate a student record.',
    },
    {
      pt: 'Grade de alunos com campo de pesquisa e ações por cartão.',
      en: 'Student grid with a search field and actions on each card.',
    },
  ),
  shot(
    'wm-pagination',
    { pt: 'Paginação', en: 'Pagination' },
    {
      pt: 'Os números abaixo da grade permitem percorrer os resultados da consulta de alunos.',
      en: 'The numbers below the grid let users browse pages of student results.',
    },
    {
      pt: 'Cartões de alunos com a página atual destacada no rodapé da lista.',
      en: 'Student cards with the current page highlighted below the list.',
    },
  ),
  shot(
    'wm-student-form',
    { pt: 'Novo aluno', en: 'New student' },
    {
      pt: 'O cadastro começa com os dados do aluno e segue com a identificação do responsável.',
      en: 'Registration starts with student details followed by guardian information.',
    },
    {
      pt: 'Primeira parte do formulário com campos do aluno e do responsável.',
      en: 'First part of the form with student and guardian fields.',
    },
  ),
  shot(
    'wm-guardian',
    { pt: 'Endereço e turma', en: 'Address and class' },
    {
      pt: 'Na parte final, o usuário completa o endereço e associa o aluno a uma turma.',
      en: 'In the final section, users complete the address and assign the student to a class.',
    },
    {
      pt: 'Parte inferior do cadastro com endereço, turma e botão de salvar.',
      en: 'Lower part of the form with address, class and save button.',
    },
  ),
  shot(
    'wm-student-details',
    { pt: 'Ficha do aluno', en: 'Student record' },
    {
      pt: 'A ficha reúne os dados de um aluno para conferência antes de alterar o cadastro.',
      en: 'The record brings together a student’s details for review before editing.',
    },
    {
      pt: 'Cartão individual com informações do aluno e ações de gestão.',
      en: 'Single card with student details and management actions.',
    },
  ),
  shot(
    'wm-users',
    { pt: 'Usuários', en: 'Users' },
    {
      pt: 'A lista permite pesquisar contas e abrir o cadastro de um usuário do sistema.',
      en: 'The list lets administrators search accounts and open a system user’s record.',
    },
    {
      pt: 'Painel de usuários com pesquisa e dois cartões de contas.',
      en: 'Users panel with a search field and two account cards.',
    },
  ),
  shot(
    'wm-user-form',
    { pt: 'Novo usuário', en: 'New user' },
    {
      pt: 'O formulário reúne os dados de identificação e acesso para criar uma conta.',
      en: 'The form collects identity and sign-in details to create an account.',
    },
    {
      pt: 'Cadastro de usuário com campos em duas colunas.',
      en: 'Two-column user registration form.',
    },
  ),
  shot(
    'wm-user-details',
    { pt: 'Conta', en: 'Account' },
    {
      pt: 'A consulta individual permite conferir os dados da conta antes de editá-la.',
      en: 'The individual view lets administrators review account details before editing.',
    },
    {
      pt: 'Cartão com dados do usuário e controle de retorno.',
      en: 'User details card with a back control.',
    },
  ),
];
export const enrollmentCategories = [
  {
    label: { pt: 'Aplicação', en: 'Application' },
    items: enrollmentApplication,
  },
  {
    label: { pt: 'Relatórios', en: 'Reports' },
    items: [
      shot(
        'wm-print',
        { pt: 'Impressão da turma', en: 'Print roster' },
        {
          pt: 'A prévia em PDF permite conferir a lista de alunos da turma antes da impressão.',
          en: 'The PDF preview lets users check the class roster before printing.',
        },
        {
          pt: 'Lista da turma em PDF ao lado das opções de impressão.',
          en: 'PDF class roster alongside print settings.',
        },
      ),
    ],
  },
  {
    label: { pt: 'Backend & API', en: 'Backend & API' },
    items: [
      shot(
        'wm-backend',
        { pt: 'Spring Boot', en: 'Spring Boot' },
        {
          pt: 'O console mostra a inicialização do backend Spring Boot no ambiente de desenvolvimento.',
          en: 'The console shows the Spring Boot backend starting in the development environment.',
        },
        {
          pt: 'IDE com a estrutura do projeto e o log do Spring Boot.',
          en: 'IDE showing the project tree and Spring Boot log.',
        },
        1040,
      ),
      shot(
        'wm-auth',
        { pt: 'Autenticação', en: 'Authentication' },
        {
          pt: 'A requisição de login no Postman mostra como a API devolve um token de acesso em JSON.',
          en: 'The Postman login request shows how the API returns an access token in JSON.',
        },
        {
          pt: 'Requisição POST e resposta JSON de autenticação no Postman.',
          en: 'POST request and JSON authentication response in Postman.',
        },
        1040,
      ),
      shot(
        'wm-api',
        { pt: 'Consulta à API', en: 'API query' },
        {
          pt: 'A requisição GET recupera registros da API. A resposta JSON mostra os campos de cada item da lista.',
          en: 'The GET request retrieves records from the API. The JSON response shows the fields of each list item.',
        },
        {
          pt: 'Postman com requisição GET e lista de objetos JSON.',
          en: 'Postman showing a GET request and a list of JSON objects.',
        },
        1040,
      ),
    ],
  },
] satisfies readonly GalleryCategory[];
