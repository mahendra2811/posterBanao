"use client"

export function SettingsSkeleton() {
  return (
    <div className="min-h-screen bg-page">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4 animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="h-10 w-10 bg-surface rounded-lg" />
            <div className="space-y-1">
              <div className="h-5 w-20 bg-primary/20 rounded" />
              <div className="h-4 w-32 bg-secondary/20 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="px-4 py-6 space-y-6 max-w-2xl mx-auto animate-pulse">
        {/* Settings sections */}
        {Array.from({ length: 4 }).map((_, sectionIndex) => (
          <div key={sectionIndex} className="space-y-1">
            {/* Section header */}
            <div className="h-4 w-24 bg-secondary/20 rounded px-4 pb-2" />

            {/* Section content */}
            <div className="glass-card divide-y divide-surface/30">
              {Array.from({ length: sectionIndex === 0 ? 3 : sectionIndex === 3 ? 2 : 2 }).map((_, itemIndex) => (
                <div key={itemIndex} className="flex items-center space-x-4 p-4">
                  {/* Icon */}
                  <div className="h-5 w-5 bg-secondary/20 rounded" />

                  {/* Content */}
                  <div className="flex-1 space-y-1">
                    <div className="h-4 w-24 bg-primary/20 rounded" />
                    <div className="h-3 w-40 bg-secondary/20 rounded" />
                  </div>

                  {/* Action */}
                  <div className="h-8 w-20 bg-surface rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App info skeleton */}
        <div className="text-center py-8 space-y-2">
          <div className="h-4 w-20 bg-primary/20 rounded mx-auto" />
          <div className="h-3 w-32 bg-secondary/20 rounded mx-auto" />
          <div className="h-3 w-28 bg-secondary/20 rounded mx-auto" />
        </div>
      </div>
    </div>
  )
}