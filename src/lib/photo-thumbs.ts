// 相册页和首页共用的预览小图（240×192，够 3 倍屏），点开后仍加载大图
import { getImage } from 'astro:assets'
import type { ImageMetadata } from 'astro'
import type { Photo } from '~/types'

export const withThumbs = (photos: Photo[]): Promise<Photo[]> =>
  Promise.all(
    photos.map(async (photo) => ({
      ...photo,
      thumb: (await getImage({ src: photo.src as ImageMetadata, width: 240, height: 192, fit: 'cover', format: 'webp', quality: 70 })).src,
    })),
  )
