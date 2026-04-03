"use client"
import { cn } from '@/lib/utils'

interface TemplateCardSkeletonProps {
  size?: 'small' | 'medium' | 'large'
  variant?: 'grid' | 'list'
}

export function TemplateCardSkeleton({
  size = 'medium',
  variant = 'grid',
}: TemplateCardSkeletonProps) {
  if (variant === 'list') {
    return (
      <div className="glass-card p-4 animate-pulse">
        <div className="flex space-x-4">
          {/* Thumbnail */}
          <div className="w-20 h-24 bg-secondary/20 rounded-lg flex-shrink-0" />

          {/* Content */}
          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <div className="h-5 w-3/4 bg-primary/20 rounded" />
              <div className="h-4 w-1/2 bg-secondary/20 rounded" />
            </div>

            <div className="flex space-x-2">
              <div className="h-5 w-16 bg-secondary/20 rounded-full" />
              <div className="h-5 w-12 bg-secondary/20 rounded-full" />
            </div>

            <div className="flex space-x-4">
              <div className="h-4 w-8 bg-secondary/20 rounded" />
              <div className="h-4 w-8 bg-secondary/20 rounded" />
              <div className="h-4 w-8 bg-secondary/20 rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "animate-pulse",
      size === 'small' && "w-36",
      size === 'medium' && "w-full max-w-48",
      size === 'large' && "w-full max-w-64"
    )}>
      <div className="glass-card overflow-hidden">
        {/* Image placeholder */}
        <div className={cn(
          "bg-secondary/20",
          size === 'small' && "aspect-[3/4]",
          size === 'medium' && "aspect-[3/4]",
          size === 'large' && "aspect-[3/4]"
        )} />

        {/* Content */}
        <div className={cn(
          "p-3 space-y-2",
          size === 'small' && "p-2 space-y-1"
        )}>
          {/* Title */}
          <div className={cn(
            "bg-primary/20 rounded",
            size === 'small' && "h-4",
            "h-4"
          )} />

          {/* Subtitle */}
          <div className="h-3 w-3/4 bg-secondary/20 rounded" />

          {/* Stats */}
          <div className="flex justify-between">
            <div className="flex space-x-3">
              <div className="h-3 w-8 bg-secondary/20 rounded" />
              <div className="h-3 w-8 bg-secondary/20 rounded" />
            </div>
            <div className="h-3 w-6 bg-secondary/20 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}