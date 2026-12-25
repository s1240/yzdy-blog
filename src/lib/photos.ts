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
  // 横图统一一种大小，竖图和方图统一另一种大小
  return width > height ? '4x3' : '3x4'
}

/** 相册的固定网址锚点：由日期和标题生成，新增其他相册不会改变它 */
function albumId(date: string, title: string) {
  let hash = 0
  for (const char of title) hash = (hash * 31 + char.codePointAt(0)!) >>> 0
  return `album-${date.replaceAll('-', '')}-${hash.toString(36)}`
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
      id: albumId(album.date ?? '', title),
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
