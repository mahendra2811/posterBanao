import { cn } from '@/lib/utils'

interface SkeletonCardProps {
  className?: string
  width?: string
  height?: string
  rounded?: string
}

export function SkeletonCard({
  className,
  width = 'w-full',
  height = 'h-48',
  rounded = 'rounded-xl'
}: SkeletonCardProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200 dark:bg-gray-700",
        width,
        height,
        rounded,
        className
      )}
    >
      <div
        className={cn(
          "w-full h-full bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent animate-shimmer",
          rounded
        )}
      />
    </div>
  )
}

interface TemplateSkeletonCardProps {
  className?: string
}

export function TemplateSkeletonCard({ className }: TemplateSkeletonCardProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Image skeleton */}
      <SkeletonCard height="h-40" />

      {/* Content skeleton */}
      <div className="space-y-2 px-1">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 animate-pulse" />
      </div>
    </div>
  )
}