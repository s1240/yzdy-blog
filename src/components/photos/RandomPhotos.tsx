import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import type { Photo } from '~/types'
import PolaroidCard from './PolaroidCard'
import PhotoGalleryModal from './PhotoGalleryModal'

// 首页相片：从所有相册里随机挑选，竖屏 5 张、横屏和电脑 10 张，只排一行
const PORTRAIT = '(orientation: portrait)'

function shuffle<T>(list: T[]) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

const RandomPhotos: React.FC<{ pool: Photo[] }> = ({ pool }) => {
  const [picked] = useState(() => shuffle(pool).slice(0, 10))
  const [rotations] = useState(() => picked.map(() => Math.random() * 20 - 10))
  const [portrait, setPortrait] = useState(() => window.matchMedia(PORTRAIT).matches)
  const [scale, setScale] = useState(1)
  const [selected, setSelected] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(boxRef, { once: true, amount: 0.4 })
  const photos = picked.slice(0, portrait ? 5 : 10)

  useEffect(() => {
    const query = window.matchMedia(PORTRAIT)
    const update = () => setPortrait(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // 一行放不下时整体按比例缩小
  useLayoutEffect(() => {
    const box = boxRef.current
    const row = rowRef.current
    if (!box || !row) return
    const fit = () => setScale(Math.min(1, box.clientWidth / (row.offsetWidth + 16)))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(row)
    return () => observer.disconnect()
  }, [])

  const openPhoto = (index: number) => {
    setSelected(index)
    window.setTimeout(() => setOpen(true), 50)
  }

  const close = () => {
    setOpen(false)
    window.setTimeout(() => setSelected(null), 200)
  }

  return (
    <>
      <div ref={boxRef} className="flex min-h-32 items-center justify-center">
        <div ref={rowRef} className="flex w-max shrink-0 items-center pl-6 pt-3 sm:pl-4" style={{ transform: `scale(${scale})` }}>
          {photos.map((photo, index) => (
            <div key={index} className="shrink-0" onClick={() => openPhoto(index)}>
              <PolaroidCard
                photo={photo}
                index={index}
                totalPhotos={photos.length}
                rotation={rotations[index]}
                variant={photo.variant}
                isVisible={isInView}
                isClicked={selected === index}
              />
            </div>
          ))}
        </div>
      </div>

      {selected !== null && (
        <PhotoGalleryModal photos={photos} title="Moments" isOpen={open} onClose={close} initialIndex={selected} />
      )}
    </>
  )
}

export default RandomPhotos
