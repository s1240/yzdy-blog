import React from 'react'
import { motion, useInView } from 'motion/react'
import type { Photo } from '~/types'
import { cn } from '~/lib/utils'
import PolaroidCard from './PolaroidCard'
import PhotoGalleryModal from './PhotoGalleryModal'

interface Props {
  photos: Photo[]
  title: string
  description?: string
  className?: string
}

const PolaroidStack: React.FC<Props> = ({ photos, title, description, className }) => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [shouldRenderModal, setShouldRenderModal] = React.useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = React.useState(0)
  const openTimerRef = React.useRef<number | null>(null)
  const closeTimerRef = React.useRef<number | null>(null)

  const handlePhotoClick = (index: number) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }

    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }

    setShouldRenderModal(true)
    setSelectedPhotoIndex(index)

    openTimerRef.current = window.setTimeout(() => {
      setIsModalOpen(true)
      openTimerRef.current = null
    }, 50)
  }

  const handleModalClose = () => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }

    setIsModalOpen(false)

    closeTimerRef.current = window.setTimeout(() => {
      setShouldRenderModal(false)
      closeTimerRef.current = null
    }, 200)
  }

  React.useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        window.clearTimeout(openTimerRef.current)
      }

      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  return (
    <>
      <motion.div ref={ref} className={cn('grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3', className)}>
        {photos.map((photo, index) => (
          <div key={typeof photo.src === 'string' ? photo.src : photo.src.src} onClick={() => handlePhotoClick(index)}>
            <PolaroidCard photo={photo} index={index} isVisible={isInView} />
          </div>
        ))}
      </motion.div>

      {shouldRenderModal && (
        <PhotoGalleryModal
          photos={photos}
          title={title}
          description={description}
          isOpen={isModalOpen}
          onClose={handleModalClose}
          initialIndex={selectedPhotoIndex}
        />
      )}
    </>
  )
}

export default PolaroidStack
