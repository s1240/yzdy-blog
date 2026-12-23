import type { ImageMetadata } from 'astro'
import type { Photo, PhotoData, PolaroidVariant } from '~/types'
import data from '~/data/albums.json'

// 相册内容在 src/data/albums.json，可以在 Pages CMS 后台编辑。
// 原图放在 src/assets/photos/，构建前由 scripts/optimize-photos.mjs 压缩。
const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos-optimized/**/*.webp',
  { eager: true },
)

interface Album {
  title?: string | null
  icon?: string | null
  date?: string | null
  description?: string | null
  photos?: string[] | string | null
}

/** 按图片比例选择拍立得版式 */
function getVariant({ width, height }: ImageMetadata): PolaroidVariant {
  const ratio = width / height
  if (ratio > 1) return '4x3'
  return ratio < 0.62 ? '9x16' : '3x4'
}

/** 把 "/album-photos/xx/01.jpg" 对应到压缩后的图片 */
function toPhoto(path: string, alt: string): Photo[] {
  const file = path.replace(/^.*?album-photos\//, '').replace(/\.[^./]+$/, '.webp')
  const img = photoModules[`../assets/photos-optimized/${file}`]?.default
  if (!img) return []
  return [{ src: img, alt, width: img.width, height: img.height, variant: getVariant(img) }]
}

export const PhotosList: PhotoData[] = ((data.albums ?? []) as Album[])
  .map((album) => {
    const title = album.title ?? ''
    return {
      title,
      icon: { type: 'emoji' as const, value: album.icon || '📷' },
      description: album.description ?? '',
      date: album.date ?? '',
      travel: '',
      photos: [album.photos ?? []].flat().flatMap((path) => toPhoto(path, title)),
    }
  })
  .filter((album) => album.photos.length > 0)
  // 新日期排在前面
  .sort((a, b) => b.date.localeCompare(a.date))
