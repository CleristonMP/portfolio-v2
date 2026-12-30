import { audienceCategories } from './audienceGallery';
import { commerceCategories } from './commerceGallery';
import { enrollmentCategories } from './enrollmentGallery';
import { reportsCategories } from './reportsGallery';
import type { GalleryCategory, GalleryCollection } from './contracts';
import { projects } from './projects';
import { courses } from './courses';

const thumbnails = {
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
} as const;

function categorized(categories: readonly GalleryCategory[]) {
  return {
    categories,
    items: categories.flatMap((category) => category.items),
  };
}

const projectMedia: Readonly<
  Record<string, Pick<GalleryCollection, 'items' | 'categories'>>
> = {
  'reports-registry': categorized(reportsCategories),
  'audience-counter': categorized(audienceCategories),
  webmatriculas: categorized(enrollmentCategories),
  dscommerce: categorized(commerceCategories),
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
        ...projectMedia[project.slug],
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
