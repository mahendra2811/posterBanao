"use client"
import { motion } from 'framer-motion'
import { Heart, Download, Eye, Share2 } from 'lucide-react'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import Image from 'next/image'
import { Template } from '@/types/template'
import { useAddFavorite, useRemoveFavorite, useFavoriteStatus } from '@/hooks/use-favorites'
import { useViewTemplate } from '@/hooks/use-templates'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface TemplateCardProps {
  template: Template
  size?: 'small' | 'medium' | 'large'
  variant?: 'grid' | 'list'
  showFavorite?: boolean
  showStats?: boolean
  priority?: boolean
}

export function TemplateCard({
  template,
  size = 'medium',
  variant = 'grid',
  showFavorite = false,
  showStats = true,
  priority = false,
}: TemplateCardProps) {
  const t = useTranslations('templates')
  const locale = useLocale()
  const { isAuthenticated } = useAuth()

  const viewTemplate = useViewTemplate()
  const addFavorite = useAddFavorite()
  const removeFavorite = useRemoveFavorite()

  const { data: favoriteStatus } = useFavoriteStatus(template.id)
  const isFavorited = favoriteStatus?.is_favorited || false

  const title = locale === 'hi' ? template.title_hi : template.title_en
  const isUpcoming = template.event_date && new Date(template.event_date) > new Date()

  const handleView = () => {
    viewTemplate.mutate({
      templateId: template.id,
      viewSource: 'gallery',
    })
  }

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isAuthenticated) {
      // Show login modal or redirect
      return
    }

    if (isFavorited) {
      await removeFavorite.mutateAsync(template.id)
    } else {
      await addFavorite.mutateAsync(template.id)
    }
  }

  if (variant === 'list') {
    return <TemplateCardList {...{
      template,
      title,
      isUpcoming,
      isFavorited,
      showFavorite,
      showStats,
      handleView,
      handleFavoriteToggle,
      priority,
      t,
    }} />
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative",
        size === 'small' && "w-36",
        size === 'medium' && "w-full max-w-48",
        size === 'large' && "w-full max-w-64"
      )}
    >
      <Link
        href={`/editor/${template.slug}`}
        onClick={handleView}
        className="block"
      >
        <div className="glass-card overflow-hidden h-full">
          {/* Image */}
          <div className={cn(
            "relative overflow-hidden bg-surface/30",
            size === 'small' && "aspect-[3/4]",
            size === 'medium' && "aspect-[3/4]",
            size === 'large' && "aspect-[3/4]"
          )}>
            <Image
              src={template.preview_url}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority={priority}
              sizes={
                size === 'small' ? '144px' :
                size === 'medium' ? '192px' :
                '256px'
              }
            />

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-white text-center space-y-2">
                <div className="text-lg font-medium">
                  {t('preview')}
                </div>
                <div className="text-sm opacity-80">
                  {t('clickToEdit')}
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-wrap gap-1">
              {isUpcoming && (
                <Badge variant="secondary" className="text-xs bg-accent/90 text-white">
                  {t('upcoming')}
                </Badge>
              )}
              {template.religion !== 'universal' && (
                <Badge variant="secondary" className="text-xs bg-primary/90 text-white capitalize">
                  {template.religion}
                </Badge>
              )}
            </div>

            {/* Favorite button */}
            {showFavorite && isAuthenticated && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleFavoriteToggle}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <Heart
                  className={cn(
                    "w-4 h-4 transition-colors",
                    isFavorited ? "fill-red-500 text-red-500" : "text-white"
                  )}
                />
              </motion.button>
            )}
          </div>

          {/* Content */}
          <div className={cn(
            "p-3 space-y-2",
            size === 'small' && "p-2 space-y-1"
          )}>
            <h3 className={cn(
              "font-medium text-primary line-clamp-2",
              size === 'small' && "text-sm",
              size === 'medium' && "text-sm",
              size === 'large' && "text-base"
            )}>
              {title}
            </h3>

            {template.event && (
              <p className={cn(
                "text-secondary capitalize line-clamp-1",
                size === 'small' && "text-xs",
                "text-xs"
              )}>
                {template.event.replace(/_/g, ' ')}
              </p>
            )}

            {/* Stats */}
            {showStats && (
              <div className="flex items-center justify-between text-xs text-secondary">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <Download className="w-3 h-3" />
                    <span>{template.download_count || 0}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{template.view_count || 0}</span>
                  </span>
                </div>
                {template.share_count > 0 && (
                  <span className="flex items-center space-x-1">
                    <Share2 className="w-3 h-3" />
                    <span>{template.share_count}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function TemplateCardList({
  template,
  title,
  isUpcoming,
  isFavorited,
  showFavorite,
  showStats,
  handleView,
  handleFavoriteToggle,
  priority,
  t,
}: any) {
  const { isAuthenticated } = useAuth()

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="group"
    >
      <Link
        href={`/editor/${template.slug}`}
        onClick={handleView}
        className="block"
      >
        <div className="glass-card p-4 flex space-x-4">
          {/* Thumbnail */}
          <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden rounded-lg bg-surface/30">
            <Image
              src={template.preview_url}
              alt={title}
              fill
              className="object-cover"
              priority={priority}
              sizes="80px"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-medium text-primary line-clamp-2">
                  {title}
                </h3>
                {template.event && (
                  <p className="text-sm text-secondary capitalize">
                    {template.event.replace(/_/g, ' ')}
                  </p>
                )}
              </div>

              {showFavorite && isAuthenticated && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleFavoriteToggle}
                  className="p-1 text-secondary hover:text-primary transition-colors"
                >
                  <Heart
                    className={cn(
                      "w-4 h-4 transition-colors",
                      isFavorited ? "fill-red-500 text-red-500" : ""
                    )}
                  />
                </motion.button>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-1">
              {isUpcoming && (
                <Badge variant="secondary" className="text-xs">
                  {t('upcoming')}
                </Badge>
              )}
              {template.religion !== 'universal' && (
                <Badge variant="outline" className="text-xs capitalize">
                  {template.religion}
                </Badge>
              )}
            </div>

            {/* Stats */}
            {showStats && (
              <div className="flex items-center space-x-4 text-xs text-secondary">
                <span className="flex items-center space-x-1">
                  <Download className="w-3 h-3" />
                  <span>{template.download_count || 0}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Eye className="w-3 h-3" />
                  <span>{template.view_count || 0}</span>
                </span>
                {template.share_count > 0 && (
                  <span className="flex items-center space-x-1">
                    <Share2 className="w-3 h-3" />
                    <span>{template.share_count}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}