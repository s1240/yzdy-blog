import type { ImageMetadata } from 'astro'
import type { Photo, PhotoData, PolaroidVariant } from '~/types'

// Auto-import optimized WebP images from the pre-compressed directory.
// Run `node scripts/optimize-photos.mjs` to regenerate after adding new photos.
const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos-optimized/**/*.webp',
  { eager: true },
)

/**
 * Get a sorted list of photos by directory name.
 * @param dir - Directory name, for example 'cats'
 * @param alt - Image alt text
 * @param variants - Variant for each image, mapped by index
 */
function getPhotos(dir: string, alt: string, variants: PolaroidVariant[]): Photo[] {
  return Object.entries(photoModules)
    .filter(([path]) => path.includes(`/${dir}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod], index) => {
      const img = mod.default
      return {
        src: img,
        alt,
        width: img.width,
        height: img.height,
        variant: variants[index] || '4x3',
      }
    })
}

export const PhotosList: PhotoData[] = [
  {
    title: '漫游华岩寺',
    icon: { type: 'emoji', value: '🛕' },
    description: '心爱之人，心诚则灵',
    date: '2026-12-02',
    travel: '',
    photos: getPhotos('huayan', '漫游华岩寺', ['9x16']),
  },
  {
    title: '半山崖线徒步',
    icon: { type: 'emoji', value: '🍁' },
    description: '浪漫之秋，尽在你身边',
    date: '2026-11-24',
    travel: '',
    photos: getPhotos('banshan', '半山崖线徒步', ['4x3', '9x16', '9x16', '9x16', '4x3', '3x4', '3x4', '3x4', '3x4', '3x4', '3x4', '3x4', '3x4', '3x4']),
  },
  {
    title: '平顶山公园徒步',
    icon: { type: 'emoji', value: '🥾' },
    description: '初秋一路风光',
    date: '2026-11-16',
    travel: '',
    photos: getPhotos('pingdingshan', '平顶山公园徒步', ['4x3', '9x16', '3x4', '3x4', '3x4', '3x4', '3x4', '3x4']),
  },
]
