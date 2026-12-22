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

// 添加相册示例：{ title, icon, description, date, travel, photos: getPhotos('文件夹名', '说明', []) }
export const PhotosList: PhotoData[] = []
