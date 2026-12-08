import type { GalleryCollection, GalleryItem, LocalMedia } from './contracts';
import { projects } from './projects';
import { courses } from './courses';

// Exact EV-01 versions; thumbnails are derived only from these sanitized rasters.
export const galleryImages = {
  'rr-search': {
    src: 'assets/media/reports-registry/rr-search.webp',
    width: 840,
    height: 525,
    alt: {
      pt: 'Consulta pública por rastreio ou número de série, sem dados identificáveis.',
      en: 'Public lookup by tracking or serial number, with identifying data removed.',
    },
  },
  'rr-admin': {
    src: 'assets/media/reports-registry/rr-admin.webp',
    width: 1360,
    height: 708,
    alt: {
      pt: 'Áreas de gestão do sistema, com identidade e contagens removidas.',
      en: 'System management areas, with identity and counts removed.',
    },
  },
  'rr-import': {
    src: 'assets/media/reports-registry/rr-import.webp',
    width: 1440,
    height: 159,
    alt: {
      pt: 'Controles de importação Excel e filtros, sem exibir registros.',
      en: 'Excel import controls and filters, without displaying records.',
    },
  },
  'ac-landscape': {
    src: 'assets/media/audience-counter/ac-landscape.webp',
    width: 1440,
    height: 563,
    alt: {
      pt: 'Contagem direta em orientação horizontal.',
      en: 'Direct counting in landscape orientation.',
    },
  },
  'ac-direct': {
    src: 'assets/media/audience-counter/ac-direct.webp',
    width: 720,
    height: 1419,
    alt: {
      pt: 'Contagem direta e histórico de demonstração em orientação vertical.',
      en: 'Direct counting and demonstration history in portrait orientation.',
    },
  },
  'ac-rows': {
    src: 'assets/media/audience-counter/ac-rows.webp',
    width: 720,
    height: 1419,
    alt: {
      pt: 'Contagem por fileiras em orientação vertical, com valores de demonstração.',
      en: 'Row-based counting in portrait orientation, with demonstration values.',
    },
  },
  'wm-admin': {
    src: 'assets/media/webmatriculas/wm-admin.webp',
    width: 1050,
    height: 700,
    alt: {
      pt: 'Navegação para turmas, alunos e usuários.',
      en: 'Navigation to classes, students and users.',
    },
  },
  'wm-classes': {
    src: 'assets/media/webmatriculas/wm-classes.webp',
    width: 1440,
    height: 810,
    alt: {
      pt: 'Consulta e gestão de turmas com dados demonstrativos.',
      en: 'Class lookup and management with demonstration data.',
    },
  },
  'wm-students': {
    src: 'assets/media/webmatriculas/wm-students.webp',
    width: 1240,
    height: 700,
    alt: {
      pt: 'Gestão de alunos com identificadores de demonstração removidos.',
      en: 'Student management with demonstration identifiers removed.',
    },
  },
  'ds-catalog': {
    src: 'assets/media/dscommerce/ds-catalog.webp',
    width: 992,
    height: 620,
    alt: {
      pt: 'Catálogo demonstrativo do projeto educacional.',
      en: 'Demonstration catalog from the educational project.',
    },
  },
  'ds-product': {
    src: 'assets/media/dscommerce/ds-product.webp',
    width: 1000,
    height: 565,
    alt: {
      pt: 'Detalhes de um produto de demonstração.',
      en: 'Details of a demonstration product.',
    },
  },
  'ds-cart': {
    src: 'assets/media/dscommerce/ds-cart.webp',
    width: 1000,
    height: 345,
    alt: {
      pt: 'Carrinho de demonstração; integração de pagamentos não implementada.',
      en: 'Demonstration cart; payment integration was not implemented.',
    },
  },
} as const satisfies Readonly<Record<string, LocalMedia>>;

export const galleryPoster = {
  src: 'assets/media/audience-counter/ac-direct-demo-poster.webp',
  width: 1560,
  height: 720,
  alt: {
    pt: 'Demonstração da contagem direta: incrementar, reduzir, salvar e zerar; valores ilustrativos.',
    en: 'Direct counting demonstration: increment, decrement, save and reset; illustrative values.',
  },
} as const satisfies LocalMedia;

const thumbnails = {
  'rr-search': {
    src: 'assets/media/thumbnails/rr-search.webp',
    width: 240,
    height: 150,
  },
  'rr-admin': {
    src: 'assets/media/thumbnails/rr-admin.webp',
    width: 240,
    height: 125,
  },
  'rr-import': {
    src: 'assets/media/thumbnails/rr-import.webp',
    width: 240,
    height: 27,
  },
  'ac-landscape': {
    src: 'assets/media/thumbnails/ac-landscape.webp',
    width: 240,
    height: 94,
  },
  'ac-direct': {
    src: 'assets/media/thumbnails/ac-direct.webp',
    width: 81,
    height: 160,
  },
  'ac-rows': {
    src: 'assets/media/thumbnails/ac-rows.webp',
    width: 81,
    height: 160,
  },
  'wm-admin': {
    src: 'assets/media/thumbnails/wm-admin.webp',
    width: 240,
    height: 160,
  },
  'wm-classes': {
    src: 'assets/media/thumbnails/wm-classes.webp',
    width: 240,
    height: 135,
  },
  'wm-students': {
    src: 'assets/media/thumbnails/wm-students.webp',
    width: 240,
    height: 135,
  },
  'ds-catalog': {
    src: 'assets/media/thumbnails/ds-catalog.webp',
    width: 240,
    height: 150,
  },
  'ds-product': {
    src: 'assets/media/thumbnails/ds-product.webp',
    width: 240,
    height: 136,
  },
  'ds-cart': {
    src: 'assets/media/thumbnails/ds-cart.webp',
    width: 240,
    height: 83,
  },
  'cert-modern': {
    src: 'assets/media/thumbnails/cert-modern.webp',
    width: 226,
    height: 160,
  },
  'cert-react': {
    src: 'assets/media/thumbnails/cert-react.webp',
    width: 226,
    height: 160,
  },
  'cert-spring': {
    src: 'assets/media/thumbnails/cert-spring.webp',
    width: 226,
    height: 160,
  },
  'cert-native': {
    src: 'assets/media/thumbnails/cert-native.webp',
    width: 215,
    height: 160,
  },
  'ac-direct-demo': {
    src: 'assets/media/thumbnails/ac-direct-demo.webp',
    width: 240,
    height: 111,
  },
} as const;

const thumbnailLabels = {
  'rr-search': { pt: 'Consultar validade', en: 'Check validity' },
  'rr-admin': { pt: 'Área de gestão', en: 'Management dashboard' },
  'rr-import': { pt: 'Importar planilha', en: 'Import spreadsheet' },
  'ac-landscape': { pt: 'Contador na horizontal', en: 'Landscape counter' },
  'ac-direct': { pt: 'Contagens salvas', en: 'Saved counts' },
  'ac-rows': { pt: 'Contar por fileira', en: 'Count by row' },
  'wm-admin': { pt: 'Painel de gestão', en: 'Management dashboard' },
  'wm-classes': { pt: 'Gerenciar turmas', en: 'Manage classes' },
  'wm-students': { pt: 'Gerenciar alunos', en: 'Manage students' },
  'ds-catalog': { pt: 'Explorar catálogo', en: 'Browse catalog' },
  'ds-product': { pt: 'Detalhes do produto', en: 'Product details' },
  'ds-cart': { pt: 'Revisar carrinho', en: 'Review cart' },
} satisfies Record<keyof typeof galleryImages, GalleryItem['caption']>;

const imageCaptions = {
  'rr-search': {
    pt: 'O formulário público permite buscar um equipamento pelo código de rastreio ou número de série. É por essa consulta que o cliente verifica a data da inspeção e a validade do laudo.',
    en: 'The public form lets clients find equipment by tracking code or serial number to check its inspection date and report validity.',
  },
  'rr-admin': {
    pt: 'Os atalhos para Equipamentos, Novos Laudos e Lotes dão acesso a tarefas internas, como localizar equipamentos e conferir laudos pendentes de avaliação.',
    en: 'The Equipment, New Reports and Batches shortcuts lead to internal tasks such as finding equipment and checking reports awaiting review.',
  },
  'rr-import': {
    pt: 'Os controles mostram onde importar a planilha Excel usada pela equipe e como filtrar a lista de equipamentos. A importação aproveita a planilha existente para registrar laudos.',
    en: 'The controls show where to import the team’s Excel spreadsheet and how to filter the equipment list. The import uses the existing spreadsheet to record inspection reports.',
  },
  'ac-landscape': {
    pt: 'Na horizontal, o total fica ao lado dos botões de mais e menos para ajustar a contagem direta enquanto o público chega.',
    en: 'In landscape mode, the total sits next to the plus and minus buttons so users can adjust the direct count as people arrive.',
  },
  'ac-direct': {
    pt: 'Na vertical, o histórico aparece acima do contador. A tela reúne as contagens já salvas e os controles para registrar a contagem atual.',
    en: 'In portrait mode, the history appears above the counter. The screen shows previously saved counts and the controls for saving the current count.',
  },
  'ac-rows': {
    pt: 'A tela mostra a fileira em contagem e os totais das anteriores. Assim, o público pode ser contado em partes antes de finalizar a contagem.',
    en: 'The screen shows the row being counted and the totals for previous rows. This lets users count the audience in sections before finishing.',
  },
  'wm-admin': {
    pt: 'O painel reúne os acessos a turmas, alunos e usuários e orienta a começar o cadastro pelas turmas.',
    en: 'The dashboard links to classes, students and users and prompts users to start by setting up classes.',
  },
  'wm-classes': {
    pt: 'A busca e o filtro por período ajudam a localizar uma turma para consultar ou editar. A captura usa dados de demonstração.',
    en: 'Search and the school shift filter help users find a class to review or edit. The screenshot uses demonstration data.',
  },
  'wm-students': {
    pt: 'A busca e o filtro por turma ajudam a localizar cadastros de alunos para edição. A captura omite os identificadores de demonstração.',
    en: 'Search and the class filter help users find student records to edit. Demonstration identifiers are omitted from the screenshot.',
  },
  'ds-catalog': {
    pt: 'A grade mostra imagens, nomes e preços de exemplo para comparar os produtos antes de abrir os detalhes.',
    en: 'The grid shows example images, names and prices so users can compare products before opening the details.',
  },
  'ds-product': {
    pt: 'A página reúne a descrição, o preço e a categoria do produto de exemplo para ajudar na decisão antes de clicar em Comprar.',
    en: 'The page shows the example product’s description, price and category to help users decide before clicking Buy.',
  },
  'ds-cart': {
    pt: 'O carrinho mostra os itens, os controles de quantidade e o total para revisar o pedido. O projeto não integra pagamentos.',
    en: 'The cart shows the items, quantity controls and total for reviewing the order. The project has no payment integration.',
  },
} satisfies Record<keyof typeof galleryImages, GalleryItem['caption']>;

function imageItem(id: keyof typeof galleryImages): GalleryItem {
  const image = galleryImages[id];
  return {
    id,
    kind: 'image',
    image,
    caption: imageCaptions[id],
    thumbnailLabel: thumbnailLabels[id],
    thumbnail: { ...thumbnails[id], alt: image.alt },
  };
}

const projectMedia: Readonly<Record<string, readonly GalleryItem[]>> = {
  'reports-registry': (['rr-search', 'rr-admin', 'rr-import'] as const).map(
    imageItem,
  ),
  'audience-counter': [
    ...(['ac-landscape', 'ac-direct', 'ac-rows'] as const).map(imageItem),
    {
      id: 'ac-direct-demo',
      kind: 'video',
      src: 'assets/media/audience-counter/ac-direct-demo.mp4',
      poster: galleryPoster,
      caption: {
        pt: 'O vídeo mostra como aumentar e reduzir a contagem direta, salvar o resultado no histórico e zerar o contador para começar de novo. Os valores são ilustrativos.',
        en: 'The video shows how to increase and decrease the direct count, save the result to history and reset the counter to start again. The values are illustrative.',
      },
      thumbnailLabel: {
        pt: 'Da contagem ao histórico',
        en: 'From count to history',
      },
      thumbnail: { ...thumbnails['ac-direct-demo'], alt: galleryPoster.alt },
    },
  ],
  webmatriculas: (['wm-admin', 'wm-classes', 'wm-students'] as const).map(
    imageItem,
  ),
  dscommerce: (['ds-catalog', 'ds-product', 'ds-cart'] as const).map(imageItem),
};

export const projectGalleries: Readonly<Record<string, GalleryCollection>> =
  Object.fromEntries(
    projects.map((project) => [
      project.slug,
      {
        id: project.slug,
        title: project.title,
        category: project.category,
        description: project.description,
        items: projectMedia[project.slug],
      },
    ]),
  );

const certificateIds = [
  'cert-modern',
  'cert-react',
  'cert-spring',
  'cert-native',
] as const;
export const certificateGalleries: readonly GalleryCollection[] = courses.map(
  (course, index) => {
    const image = course.image!;
    const id = certificateIds[index];
    return {
      id: course.id,
      title: course.title,
      description: { pt: course.institution, en: course.institution },
      items: [
        {
          id,
          kind: 'image',
          image,
          caption: image.alt,
          thumbnail: { ...thumbnails[id], alt: image.alt },
        },
      ],
    };
  },
);
export const allGalleries = [
  ...Object.values(projectGalleries),
  ...certificateGalleries,
];
