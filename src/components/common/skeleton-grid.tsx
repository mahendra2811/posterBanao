import { TemplateSkeletonCard } from './skeleton-card'

interface SkeletonGridProps {
  count?: number
  columns?: number
  className?: string
}

export function SkeletonGrid({
  count = 6,
  columns = 2,
  className
}: SkeletonGridProps) {
  const gridCols = columns === 2 ? 'grid-cols-2' : columns === 3 ? 'grid-cols-3' : 'grid-cols-1'

  return (
    <div className={`grid ${gridCols} gap-4 ${className || ''}`}>
      {Array.from({ length: count }, (_, i) => (
        <TemplateSkeletonCard key={i} />
      ))}
    </div>
  )
}

interface HorizontalSkeletonRowProps {
  count?: number
  className?: string
}

export function HorizontalSkeletonRow({
  count = 4,
  className
}: HorizontalSkeletonRowProps) {
  return (
    <div className={`flex space-x-4 overflow-hidden ${className || ''}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex-shrink-0 w-32">
          <TemplateSkeletonCard />
        </div>
      ))}
    </div>
  )
}