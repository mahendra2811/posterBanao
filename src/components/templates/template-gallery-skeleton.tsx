"use client"
import { TemplateCardSkeleton } from './template-card-skeleton'

export function TemplateGallerySkeleton() {
  return (
    <div className="min-h-screen bg-page">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4 space-y-4 animate-pulse">
          {/* Search and controls */}
          <div className="flex items-center space-x-3">
            <div className="flex-1 h-10 bg-surface rounded-lg" />
            <div className="h-10 w-10 bg-surface rounded-lg" />
            <div className="h-10 w-20 bg-surface rounded-lg" />
          </div>

          {/* Category chips */}
          <div className="flex space-x-2 overflow-x-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-8 w-20 bg-surface rounded-full flex-shrink-0" />
            ))}
          </div>

          {/* Results count */}
          <div className="flex justify-between">
            <div className="h-4 w-32 bg-secondary/20 rounded" />
            <div className="h-4 w-24 bg-secondary/20 rounded" />
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <TemplateCardSkeleton key={i} />
          ))}
        </div>
      </main>
    </div>
  )
}