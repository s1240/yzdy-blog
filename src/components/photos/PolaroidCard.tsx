import React from 'react'
import { motion } from 'motion/react'
import type { Photo } from '~/types'

interface Props {
  photo: Photo
  index: number
  isVisible: boolean
}

// 所有照片统一为 3:4 的白框卡片，超出部分居中裁切；点开后显示完整原图
const PolaroidCard: React.FC<Props> = ({ photo, index, isVisible }) => {
  const imgSrc = typeof photo.src === 'string' ? photo.src : photo.src.src
  const imgWidth = typeof photo.src === 'string' ? photo.width : photo.src.width
  const imgHeight = typeof photo.src === 'string' ? photo.height : photo.src.height

  return (
    <motion.div
      className="aspect-[3/4] w-full cursor-pointer border border-gray-200 bg-white p-1 shadow-md transition-shadow duration-300 hover:shadow-xl sm:p-1.5"
      initial="hidden"
      animate={isVisible ? 'show' : 'hidden'}
      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ scale: 1.04, transition: { duration: 0.15 } }}
    >
      <div className="h-full w-full overflow-hidden bg-gray-100">
        <img
          src={imgSrc}
          width={imgWidth}
          height={imgHeight}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          alt={photo.alt}
        />
      </div>
    </motion.div>
  )
}

export default PolaroidCard
