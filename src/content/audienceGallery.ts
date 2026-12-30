import type {
  GalleryCategory,
  GalleryVideo,
  LocalizedText,
  LocalMedia,
} from './contracts';

function audienceItem(
  id: string,
  [width, height, thumbWidth, thumbHeight]: readonly [
    number,
    number,
    number,
    number,
  ],
  thumbnailLabel: LocalizedText,
  caption: LocalizedText,
  alt: LocalizedText,
  suffix: '' | '-poster' = '',
) {
  const base = 'assets/media/audience-counter';
  const image: LocalMedia = {
    src: `${base}/${id}${suffix}.webp`,
    width,
    height,
    alt,
  };
  const thumbnail: LocalMedia = {
    src: `assets/media/thumbnails/${id}.webp`,
    width: thumbWidth,
    height: thumbHeight,
    alt,
  };
  return {
    id,
    thumbnailLabel,
    caption,
    thumbnail,
    kind: 'image' as const,
    image,
  };
}

function demo(
  id: string,
  dimensions: readonly [number, number, number, number],
  title: LocalizedText,
  caption: LocalizedText,
  alt: LocalizedText,
  duration: string,
): GalleryVideo {
  const { image, thumbnail } = audienceItem(
    id,
    dimensions,
    title,
    caption,
    alt,
    '-poster',
  );
  return {
    id,
    thumbnailLabel: title,
    caption,
    thumbnail,
    kind: 'video',
    poster: image,
    duration,
    src: `assets/media/audience-counter/${id}.mp4`,
  };
}
const app = [
  audienceItem(
    'ac-direct',
    [1080, 2263, 76, 160],
    { pt: 'Contagem direta', en: 'Direct count' },
    {
      pt: 'Em pé, o celular mostra o histórico acima do contador. Use + e − para ajustar o público à medida que as pessoas chegam ou saem.',
      en: 'In portrait mode, saved counts appear above the counter. Use + and − to adjust attendance as people arrive or leave.',
    },
    {
      pt: 'Contador zerado abaixo de três registros salvos, com botões de ajuste na parte inferior.',
      en: 'Zero count below three saved entries, with adjustment buttons at the bottom.',
    },
  ),
  audienceItem(
    'ac-landscape',
    [1600, 720, 240, 108],
    { pt: 'Primeira contagem', en: 'First count' },
    {
      pt: 'Na horizontal, os controles ficam ao lado do contador. Antes do primeiro registro, o histórico está vazio.',
      en: 'In landscape mode, the controls sit beside the counter. The history is empty before the first entry.',
    },
    {
      pt: 'Tela horizontal com contador à esquerda e controles à direita.',
      en: 'Landscape screen with the counter on the left and controls on the right.',
    },
  ),
  audienceItem(
    'ac-history',
    [1600, 720, 240, 108],
    { pt: 'Histórico', en: 'History' },
    {
      pt: 'Depois de salvar, é possível consultar a data, a hora e o total de cada contagem sem sair da tela.',
      en: 'After saving, users can check the date, time and total of each count on the same screen.',
    },
    {
      pt: 'Lista de contagens salvas ao lado dos botões Zerar e Salvar.',
      en: 'Saved counts beside the Reset and Save buttons.',
    },
  ),
  audienceItem(
    'ac-rows',
    [1080, 2263, 76, 160],
    { pt: 'Por fileiras', en: 'By row' },
    {
      pt: 'Para contar um público sentado, informe o número de fileiras e conte uma de cada vez. Os subtotais anteriores ficam visíveis.',
      en: 'For a seated audience, enter the number of rows and count one at a time. Previous row totals remain visible.',
    },
    {
      pt: 'Tela vertical com a terceira fileira em andamento e os totais das duas primeiras.',
      en: 'Portrait view showing the third row in progress and totals for the first two.',
    },
  ),
  audienceItem(
    'ac-rows-landscape',
    [1600, 720, 240, 108],
    { pt: 'Fileira atual', en: 'Current row' },
    {
      pt: 'Na horizontal, a contagem atual aparece no centro, entre o histórico de sessões e os subtotais por fileira.',
      en: 'In landscape mode, the current count sits between the session history and the individual row totals.',
    },
    {
      pt: 'Contagem da quinta fileira com controles de ajuste à direita.',
      en: 'Fifth row count with adjustment controls on the right.',
    },
  ),
  audienceItem(
    'ac-total',
    [1600, 720, 240, 108],
    { pt: 'Total de pessoas', en: 'Attendance total' },
    {
      pt: 'Ao finalizar a última fileira, o aplicativo soma as contagens e oferece a opção de salvar o total.',
      en: 'After the last row, the app adds up the counts and offers to save the total.',
    },
    {
      pt: 'Total de pessoas acima do botão Salvar Total, ao lado do histórico.',
      en: 'Attendance total above the Save Total button beside the history.',
    },
  ),
];
export const audienceCover = app[1].image;
export const audienceCategories = [
  { label: { pt: 'Aplicativo', en: 'App' }, items: app },
  {
    label: { pt: 'Vídeos demonstrativos', en: 'Demo videos' },
    items: [
      demo(
        'ac-overview',
        [540, 1170, 74, 160],
        { pt: 'Dois modos', en: 'Both modes' },
        {
          pt: 'Na vertical, a demonstração começa com a contagem direta, mostra como limpar o histórico e passa à contagem por fileiras, com o total salvo ao final.',
          en: 'In portrait mode, the demo starts with direct counting, shows how to clear the history, then switches to counting by row and saves the total.',
        },
        {
          pt: 'Contagem por fileiras na tela vertical.',
          en: 'Counting by row in portrait mode.',
        },
        '1:35',
      ),
      demo(
        'ac-direct-demo',
        [1170, 540, 240, 111],
        { pt: 'Contagem direta', en: 'Direct count' },
        {
          pt: 'Na horizontal, o vídeo mostra como aumentar e reduzir a contagem, salvar registros no histórico e zerar o contador.',
          en: 'In landscape mode, the video shows how to increase and decrease the count, save entries to the history and reset the counter.',
        },
        {
          pt: 'Contador e histórico na tela horizontal.',
          en: 'Counter and history in landscape mode.',
        },
        '0:20',
      ),
      demo(
        'ac-rows-demo',
        [1170, 540, 240, 111],
        { pt: 'Por fileiras', en: 'By row' },
        {
          pt: 'O vídeo acompanha a definição do número de fileiras, a contagem de cada uma e o registro do total no histórico, na horizontal.',
          en: 'The landscape demo shows how to set the number of rows, count each one and save the combined total to the history.',
        },
        {
          pt: 'Contagem horizontal com subtotais por fileira.',
          en: 'Landscape view with individual row totals.',
        },
        '0:42',
      ),
    ],
  },
] satisfies readonly GalleryCategory[];
