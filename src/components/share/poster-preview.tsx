"use client"
import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Download, Eye, Maximize2 } from 'lucide-react'
import { Template } from '@/types/template'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PosterPreviewProps {
  template: Template
  templateJson?: any
  onSaveImage: (blob: Blob) => void
}

export function PosterPreview({ template, templateJson, onSaveImage }: PosterPreviewProps) {
  const t = useTranslations('share.preview')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [imageBlob, setImageBlob] = useState<Blob | null>(null)

  // For now, we'll show the preview image since implementing full Fabric.js rendering
  // would require the actual template data and user profile data
  const previewUrl = template.preview_url

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleSaveImage = async () => {
    // In a real implementation, this would capture the canvas as a blob
    if (imageBlob) {
      onSaveImage(imageBlob)
    } else {
      // For now, we'll create a mock blob from the preview image
      try {
        const response = await fetch(previewUrl)
        const blob = await response.blob()
        onSaveImage(blob)
      } catch (error) {
        console.error('Failed to save image:', error)
      }
    }
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h3 className="text-lg font-semibold text-primary text-center">
          {t('title')}
        </h3>

        {/* Preview Container */}
        <div className="relative bg-surface/30 rounded-lg overflow-hidden">
          {/* Canvas (hidden, used for actual rendering) */}
          <canvas
            ref={canvasRef}
            className="hidden"
            width={1080}
            height={1920}
          />

          {/* Preview Image */}
          <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden">
            {isLoading ? (
              <div className="absolute inset-0 bg-surface/30 animate-pulse" />
            ) : (
              <img
                src={previewUrl}
                alt={template.title_en}
                className="w-full h-full object-cover"
                onLoad={() => setIsLoading(false)}
              />
            )}

            {/* Overlay controls */}
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex space-x-3">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleFullscreen}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
                >
                  <Maximize2 className="w-5 h-5" />
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSaveImage}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
                >
                  <Download className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Loading overlay */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-secondary">{t('generating')}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-secondary">
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{template.view_count || 0} views</span>
          </div>
          <div className="flex items-center space-x-1">
            <Download className="w-4 h-4" />
            <span>{template.download_count || 0} downloads</span>
          </div>
        </div>

        {/* Download button */}
        <Button
          onClick={handleSaveImage}
          variant="outline"
          className="w-full flex items-center justify-center space-x-2"
          disabled={isLoading}
        >
          <Download className="w-4 h-4" />
          <span>{t('saveToDevice')}</span>
        </Button>
      </motion.div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={toggleFullscreen}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-sm w-full aspect-[3/4] bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewUrl}
              alt={template.title_en}
              className="w-full h-full object-cover"
            />

            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
            >
              <Maximize2 className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}