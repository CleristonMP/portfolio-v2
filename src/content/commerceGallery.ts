import type { GalleryCategory } from './contracts';
import { technicalShot } from './technicalShot';

const shot = technicalShot('dscommerce');

export const storefront = [
  shot(
    'ds-catalog',
    { pt: 'Catálogo', en: 'Catalog' },
    {
      pt: 'Na vitrine em React, o cliente pode pesquisar produtos e comparar os preços antes de abrir um item.',
      en: 'In the React storefront, customers can search for products and compare prices before opening an item.',
    },
    {
      pt: 'Campo de busca sobre uma grade de produtos com fotos, nomes e preços.',
      en: 'Search field above a grid of product photos, names and prices.',
    },
  ),
  shot(
    'ds-product',
    { pt: 'Detalhes do produto', en: 'Product details' },
    {
      pt: 'A página reúne a descrição e o preço do produto. O botão Comprar leva o item ao carrinho.',
      en: 'The page brings together the product description and price. The Buy button adds the item to the cart.',
    },
    {
      pt: 'Detalhes de um notebook com foto, preço, descrição e botões de compra e retorno.',
      en: 'Laptop details with a photo, price, description, buy and back buttons.',
    },
  ),
  shot(
    'ds-cart',
    { pt: 'Carrinho', en: 'Cart' },
    {
      pt: 'O cliente pode conferir a quantidade e o total, continuar comprando ou limpar o carrinho. O projeto não integra pagamentos.',
      en: 'Customers can review the quantity and total, continue shopping or clear the cart. The project does not integrate payments.',
    },
    {
      pt: 'Carrinho com um produto, valor total e opções para finalizar o pedido, continuar ou limpar.',
      en: 'Cart with one product, the total and options to place the order, continue shopping or clear the cart.',
    },
  ),
  shot(
    'ds-login',
    { pt: 'Acesso à loja', en: 'Store sign-in' },
    {
      pt: 'O formulário solicita e-mail e senha para identificar o usuário na loja.',
      en: 'The form asks for an email and password to authenticate the store user.',
    },
    {
      pt: 'Tela de login com dois campos e botão Entrar sob o cabeçalho amarelo.',
      en: 'Sign-in screen with two fields and a sign-in button below the yellow header.',
    },
  ),
];

export const commerceCategories = [
  { label: { pt: 'Loja', en: 'Store' }, items: storefront },
  {
    label: { pt: 'Administração', en: 'Administration' },
    items: [
      shot(
        'ds-admin',
        { pt: 'Painel administrativo', en: 'Admin dashboard' },
        {
          pt: 'O menu do painel dá acesso à gestão dos produtos exibidos na loja.',
          en: 'The dashboard menu leads to the management area for products shown in the store.',
        },
        {
          pt: 'Página de boas-vindas com a barra verde do DSC Admin e o menu de produtos.',
          en: 'Welcome page with the green DSC Admin header and products menu.',
        },
      ),
      shot(
        'ds-products',
        { pt: 'Lista de produtos', en: 'Product list' },
        {
          pt: 'A pesquisa ajuda a localizar um produto. Cada linha traz o preço e os controles para editar ou excluir o registro.',
          en: 'Search helps locate a product. Each row shows its price and controls to edit or delete the record.',
        },
        {
          pt: 'Tabela de produtos com miniaturas, nomes, preços e ícones de ação.',
          en: 'Product table with thumbnails, names, prices and action icons.',
        },
      ),
      shot(
        'ds-more',
        { pt: 'Carregar mais', en: 'Load more' },
        {
          pt: 'No fim da tabela, o botão Carregar mais permite consultar outros produtos sem sair da listagem.',
          en: 'At the bottom of the table, Load more lets users browse additional products without leaving the list.',
        },
        {
          pt: 'Últimas linhas da tabela de produtos e botão Carregar mais.',
          en: 'Bottom rows of the product table and the Load more button.',
        },
      ),
      shot(
        'ds-create',
        { pt: 'Novo produto', en: 'New product' },
        {
          pt: 'O cadastro reúne nome, preço, endereço da imagem, categoria e descrição do novo item.',
          en: 'The form collects the new item’s name, price, image URL, category and description.',
        },
        {
          pt: 'Formulário de produto em branco com opções de salvar e cancelar.',
          en: 'Blank product form with save and cancel options.',
        },
      ),
      shot(
        'ds-edit',
        { pt: 'Editar produto', en: 'Edit product' },
        {
          pt: 'Na edição, o formulário abre com os dados do produto para que o administrador revise os valores antes de salvar.',
          en: 'When editing, the form opens with the product’s current details so the administrator can review them before saving.',
        },
        {
          pt: 'Formulário preenchido com os dados de um produto e a descrição em várias linhas.',
          en: 'Populated product form with a multiline description.',
        },
      ),
    ],
  },
  {
    label: { pt: 'Backend & API', en: 'Backend & API' },
    items: [
      shot(
        'ds-backend',
        { pt: 'Spring Boot', en: 'Spring Boot' },
        {
          pt: 'O console mostra a inicialização do backend Spring Boot que atende às requisições da loja.',
          en: 'The console shows the Spring Boot backend starting up to serve requests from the store.',
        },
        {
          pt: 'Ambiente de desenvolvimento com a estrutura do projeto e o log de inicialização do Spring Boot.',
          en: 'Development environment with the project tree and Spring Boot startup log.',
        },
        1040,
      ),
      shot(
        'ds-auth',
        { pt: 'Autenticação', en: 'Authentication' },
        {
          pt: 'A requisição de login no Postman mostra como a API retorna um token de acesso em JSON.',
          en: 'The sign-in request in Postman shows how the API returns an access token in JSON.',
        },
        {
          pt: 'Requisição POST e resposta de autenticação no Postman.',
          en: 'POST request and authentication response in Postman.',
        },
        1040,
      ),
      shot(
        'ds-api',
        { pt: 'Consulta de produtos', en: 'Product query' },
        {
          pt: 'A requisição GET à API REST retorna produtos em JSON. Os campos de nome, preço e imagem correspondem às informações da vitrine.',
          en: 'A GET request to the REST API returns products in JSON. The name, price and image fields correspond to the information in the storefront.',
        },
        {
          pt: 'Postman com a consulta de produtos e a lista de objetos JSON na resposta.',
          en: 'Postman showing a product query and a list of JSON objects in the response.',
        },
        1040,
      ),
    ],
  },
] satisfies readonly GalleryCategory[];
