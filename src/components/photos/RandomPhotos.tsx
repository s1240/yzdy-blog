import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import type { Photo } from '~/types'
import PolaroidCard from './PolaroidCard'
import PhotoGalleryModal from './PhotoGalleryModal'

// 首页相片：从所有相册里随机挑选，共 10 张排一行；竖屏一屏看到 5 张、左右滑动看其余，横屏和电脑 10 张全部显示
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
  const [size, setSize] = useState<{ width: number; height: number }>()
  const [selected, setSelected] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(boxRef, { once: true, amount: 0.4 })
  const photos = picked
  const visible = portrait ? Math.min(5, photos.length) : photos.length

  useEffect(() => {
    const query = window.matchMedia(PORTRAIT)
    const update = () => setPortrait(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // 整排按比例缩放，让一屏正好放下 visible 张
  useLayoutEffect(() => {
    const box = boxRef.current
    const row = rowRef.current
    if (!box || !row) return
    const fit = () => {
      // 两边各留一点空间给倾斜的边角
      const lead = parseFloat(getComputedStyle(row).paddingLeft)
      const shown = lead + ((row.offsetWidth - lead) * visible) / row.children.length
      const next = (box.clientWidth - 12) / shown
      setScale(next)
      // 上下留出倾斜边角和阴影的余量（横向滚动容器会裁掉超出部分）
      setSize({ width: row.offsetWidth * next + 12, height: row.offsetHeight * next + 16 })
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(row)
    return () => observer.disconnect()
  }, [visible])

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
      <div
        ref={boxRef}
        className="overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative mx-auto" style={size}>
          <div
            ref={rowRef}
            className="absolute top-2 left-1.5 flex w-max origin-top-left items-center pt-3 pl-6 sm:pl-4"
            style={{ transform: `scale(${scale})` }}
          >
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
      </div>

      {selected !== null && <PhotoGalleryModal photos={photos} title="Moments" isOpen={open} onClose={close} initialIndex={selected} />}
    </>
  )
}

export default RandomPhotos
