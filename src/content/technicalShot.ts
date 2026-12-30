import type { GalleryImage, LocalizedText } from './contracts';

export function technicalShot(
  folder: 'reports-registry' | 'webmatriculas' | 'dscommerce',
) {
  return function shot(
    id: string,
    thumbnailLabel: LocalizedText,
    caption: LocalizedText,
    alt: LocalizedText,
    height = 1080,
  ): GalleryImage {
    return {
      id,
      kind: 'image',
      thumbnailLabel,
      caption,
      image: {
        src: `assets/media/${folder}/${id}.webp`,
        width: 1920,
        height,
        alt,
      },
      thumbnail: {
        src: `assets/media/thumbnails/${id}.webp`,
        width: 240,
        height: height / 8,
        alt,
      },
    };
  };
}
