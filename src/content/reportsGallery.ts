import type { GalleryImage, GalleryCategory, LocalizedText } from './contracts';

function shot(
  id: string,
  thumbnailLabel: LocalizedText,
  caption: LocalizedText,
  alt: LocalizedText,
): GalleryImage {
  return {
    id,
    kind: 'image',
    thumbnailLabel,
    caption,
    image: {
      src: `assets/media/reports-registry/${id}.webp`,
      width: 1920,
      height: 1080,
      alt,
    },
    thumbnail: {
      src: `assets/media/thumbnails/${id}.webp`,
      width: 240,
      height: 135,
      alt,
    },
  };
}

export const reportsApplication = [
  shot(
    'rr-search',
    { pt: 'Consulta pública', en: 'Public lookup' },
    {
      pt: 'O formulário público permite buscar um equipamento pelo código de rastreio ou número de série. É por essa consulta que o cliente verifica a data da inspeção e a validade do laudo.',
      en: 'The public form lets clients find equipment by tracking code or serial number to check its inspection date and report validity.',
    },
    {
      pt: 'Formulário de busca por rastreio ou série.',
      en: 'Lookup form with tracking and serial number fields.',
    },
  ),
  shot(
    'rr-tracking',
    { pt: 'Resultado da busca', en: 'Lookup result' },
    {
      pt: 'O resultado reúne o equipamento, a data do teste e o prazo de validade. Neste exemplo, o status indica que o laudo venceu.',
      en: 'The result shows the equipment, test date and validity period. In this example, the report has expired.',
    },
    {
      pt: 'Consulta com status vencido em vermelho.',
      en: 'Lookup result with an expired status in red.',
    },
  ),
  shot(
    'rr-admin',
    { pt: 'Área de gestão', en: 'Management dashboard' },
    {
      pt: 'Os atalhos para Equipamentos, Novos Laudos e Lotes dão acesso a tarefas internas, como localizar equipamentos e conferir laudos pendentes de avaliação.',
      en: 'The Equipment, New Reports and Batches shortcuts lead to internal tasks such as finding equipment and checking reports awaiting review.',
    },
    {
      pt: 'Painel com atalhos e avisos de pendências.',
      en: 'Dashboard with shortcuts and pending work alerts.',
    },
  ),
  shot(
    'rr-import',
    { pt: 'Busca e Excel', en: 'Search and Excel' },
    {
      pt: 'A lista de laudos permite buscar por rastreio ou série e filtrar por lote. O botão Importar arquivo .xlsx inicia a inclusão de registros a partir da planilha da equipe.',
      en: 'The report list supports tracking or serial number searches and batch filters. The Import .xlsx button starts importing records from the team’s spreadsheet.',
    },
    {
      pt: 'Tabela de laudos com filtros e ações de importação e exportação.',
      en: 'Report table with filters and import and export controls.',
    },
  ),
  shot(
    'rr-form',
    { pt: 'Novo laudo', en: 'New report' },
    {
      pt: 'No cadastro, a equipe seleciona o lote e informa a identificação do equipamento antes de preencher os dados do ensaio.',
      en: 'The team selects a batch and identifies the equipment before entering test data.',
    },
    {
      pt: 'Formulário de laudo com lote, rastreio e número de série.',
      en: 'Report form with batch, tracking and serial numbers.',
    },
  ),
  shot(
    'rr-test',
    { pt: 'Dados do ensaio', en: 'Test data' },
    {
      pt: 'A parte final do cadastro reúne a norma, a tensão aplicada, a validade e o resultado. A equipe seleciona o instrumento de teste antes de salvar.',
      en: 'The final part of the form records the standard, applied voltage, validity and result. The team selects the test instrument before saving.',
    },
    {
      pt: 'Campos de ensaio e botão Salvar.',
      en: 'Test fields and Save button.',
    },
  ),
  shot(
    'rr-details',
    { pt: 'Revisão do laudo', en: 'Report review' },
    {
      pt: 'O detalhe reúne o resultado do ensaio, o instrumento usado e a situação da validação. Aqui o resultado já é aprovado, mas a validação ainda está pendente.',
      en: 'The detail view shows the test result, instrument and validation status. Here the equipment passed the test and the report still awaits validation.',
    },
    {
      pt: 'Laudo com resultado aprovado e validação pendente.',
      en: 'Report showing a passing result and pending validation.',
    },
  ),
  shot(
    'rr-approval',
    { pt: 'Aprovar laudo', en: 'Approve report' },
    {
      pt: 'Ao aprovar o laudo, a equipe confirma a decisão em uma janela sobre os detalhes do equipamento.',
      en: 'A dialog over the equipment details asks the team to confirm report approval.',
    },
    {
      pt: 'Confirmação de aprovação com opções de aprovar ou fechar.',
      en: 'Approval dialog with approve and close options.',
    },
  ),
  shot(
    'rr-validated',
    { pt: 'Laudo validado', en: 'Validated report' },
    {
      pt: 'Após a validação, a tela mostra os responsáveis pelo ensaio e oferece acesso ao laudo completo com a opção de incluir assinatura digital.',
      en: 'After validation, the screen lists the people responsible for the test and offers access to the full report with an optional digital signature.',
    },
    {
      pt: 'Status validado e opção de abrir o laudo completo.',
      en: 'Validated status and full report option.',
    },
  ),
  shot(
    'rr-batches',
    { pt: 'Lista de lotes', en: 'Batch list' },
    {
      pt: 'A lista associa cada lote a um contratante e à equipe técnica. As ações permitem editar o lote ou abrir um novo cadastro.',
      en: 'The list connects each batch to a client and the technical team. Users can edit a batch or create a new one.',
    },
    {
      pt: 'Tabela de lotes com contratantes e responsáveis.',
      en: 'Batch table with clients and assigned staff.',
    },
  ),
  shot(
    'rr-batch-form',
    { pt: 'Novo lote', en: 'New batch' },
    {
      pt: 'O formulário vincula o número do lote à empresa contratante e aos profissionais responsáveis pelos ensaios.',
      en: 'The form links the batch number to the client company and the people responsible for testing.',
    },
    {
      pt: 'Cadastro de lote com seletores de contratante e equipe.',
      en: 'Batch form with client and team selectors.',
    },
  ),
  shot(
    'rr-batch',
    { pt: 'Detalhes do lote', en: 'Batch details' },
    {
      pt: 'A tabela reúne os equipamentos do lote e seus resultados. A equipe pode selecionar registros para preparar os laudos para impressão.',
      en: 'The table groups equipment and results by batch. The team can select records to prepare reports for printing.',
    },
    {
      pt: 'Tabela de equipamentos do lote com seleção de linhas.',
      en: 'Batch equipment table with row selection.',
    },
  ),
  shot(
    'rr-contractors',
    { pt: 'Contratantes', en: 'Clients' },
    {
      pt: 'O cadastro de contratantes reúne os contatos de cada empresa e oferece ações para atualizar os registros usados na abertura de lotes.',
      en: 'The client list shows company contacts and lets the team update records used when opening batches.',
    },
    {
      pt: 'Lista de empresas com contatos e ações de edição.',
      en: 'Company list with contacts and edit controls.',
    },
  ),
  shot(
    'rr-contractor',
    { pt: 'Lotes por empresa', en: 'Batches by client' },
    {
      pt: 'A ficha da empresa mostra seus lotes e os profissionais vinculados a cada um, facilitando a consulta por contratante.',
      en: 'The company record lists its batches and the team assigned to each one, making it easy to look up work by client.',
    },
    {
      pt: 'Ficha de contratante com tabela de lotes.',
      en: 'Client record with a batch table.',
    },
  ),
  shot(
    'rr-standards',
    { pt: 'Normas de ensaio', en: 'Test standards' },
    {
      pt: 'A lista de normas permite cadastrar e editar as referências disponíveis no formulário de ensaio.',
      en: 'The standards list lets the team add and edit references available on the test form.',
    },
    {
      pt: 'Lista de normas com ações de edição.',
      en: 'Standards list with edit controls.',
    },
  ),
  shot(
    'rr-specs',
    { pt: 'Especificações', en: 'Specifications' },
    {
      pt: 'A tabela organiza os tipos de equipamento por código, classe e unidade para uso no cadastro de laudos.',
      en: 'The table organizes equipment types by code, class and unit for use in report forms.',
    },
    {
      pt: 'Tabela de especificações de equipamentos.',
      en: 'Equipment specifications table.',
    },
  ),
  shot(
    'rr-device',
    { pt: 'Instrumentos de teste', en: 'Test instruments' },
    {
      pt: 'O cadastro do instrumento registra modelo, número de série e validade da calibração para identificar o equipamento usado no ensaio.',
      en: 'The instrument form records the model, serial number and calibration expiry to identify the device used for the test.',
    },
    {
      pt: 'Formulário de equipamento de teste e certificado de calibração.',
      en: 'Test device form with calibration certificate fields.',
    },
  ),
  shot(
    'rr-users',
    { pt: 'Perfis de usuário', en: 'User roles' },
    {
      pt: 'A tela associa usuários às suas funções e permite editar os cadastros da equipe.',
      en: 'The screen lists each user’s role and lets the team edit user records.',
    },
    {
      pt: 'Tabela de usuários com funções e ações.',
      en: 'User table with roles and actions.',
    },
  ),
];
export const reportsCategories = [
  { label: { pt: 'Aplicação', en: 'Application' }, items: reportsApplication },
  {
    label: { pt: 'Relatórios', en: 'Reports' },
    items: [
      shot(
        'rr-print',
        { pt: 'Laudo para impressão', en: 'Print preview' },
        {
          pt: 'A prévia do laudo em PDF reúne identificação, condições do ensaio, resultado e recomendações. O comando no topo permite imprimir o documento demonstrativo.',
          en: 'The PDF preview brings together equipment details, test conditions, the result and recommendations. The command at the top prints the sample report.',
        },
        {
          pt: 'Prévia do laudo de rigidez dielétrica com comando de impressão.',
          en: 'Dielectric strength report preview with print command.',
        },
      ),
      shot(
        'rr-signed',
        { pt: 'Assinatura digital', en: 'Digital signature' },
        {
          pt: 'A parte final do laudo mostra as informações do ensaio e a assinatura digital demonstrativa incluída na versão para impressão.',
          en: 'The end of the report shows test information and the sample digital signature included in the print version.',
        },
        {
          pt: 'Rodapé do laudo com assinatura demonstrativa.',
          en: 'Report footer with a sample signature.',
        },
      ),
    ],
  },
  {
    label: { pt: 'Backend & API', en: 'Backend & API' },
    items: [
      shot(
        'rr-backend',
        { pt: 'Spring Boot', en: 'Spring Boot' },
        {
          pt: 'O console mostra a inicialização da API REST em Spring Boot no perfil de teste, desde a configuração dos repositórios até a partida do servidor.',
          en: 'The console shows the Spring Boot REST API starting in the test profile, from repository setup to server startup.',
        },
        {
          pt: 'Console de inicialização da API e documentação do projeto.',
          en: 'API startup console and project documentation.',
        },
      ),
      shot(
        'rr-login',
        { pt: 'Autenticação', en: 'Authentication' },
        {
          pt: 'No Postman, a requisição POST de autenticação usa variáveis para usuário e senha. A resposta JSON de demonstração apresenta o token, a validade e o escopo de acesso.',
          en: 'In Postman, the authentication POST uses variables for the username and password. The sample JSON response shows the token, expiry and access scope.',
        },
        {
          pt: 'Requisição de login e resposta JSON de exemplo no Postman.',
          en: 'Postman login request and sample JSON response.',
        },
      ),
      shot(
        'rr-api',
        { pt: 'Consulta REST', en: 'REST lookup' },
        {
          pt: 'A requisição GET consulta os equipamentos. Na resposta JSON, cada registro reúne os dados de rastreio, a especificação e o lote associado.',
          en: 'The GET request retrieves equipment. Each JSON record includes tracking information, the specification and the associated batch.',
        },
        {
          pt: 'Consulta de equipamentos no Postman com resposta JSON.',
          en: 'Postman equipment request with a JSON response.',
        },
      ),
    ],
  },
] satisfies readonly GalleryCategory[];
