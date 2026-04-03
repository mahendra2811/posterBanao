"use client"

export function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-page">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4 animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="h-10 w-10 bg-surface rounded-lg" />
            <div className="space-y-1">
              <div className="h-5 w-24 bg-primary/20 rounded" />
              <div className="h-4 w-40 bg-secondary/20 rounded" />
            </div>
          </div>

          {/* Tab navigation skeleton */}
          <div className="mt-6">
            <div className="flex space-x-1 bg-surface/30 rounded-lg p-1">
              <div className="h-10 w-32 bg-surface rounded-md" />
              <div className="h-10 w-32 bg-surface rounded-md" />
            </div>
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-8 animate-pulse">
        {/* Photo section skeleton */}
        <div className="glass-card p-6 space-y-4">
          <div className="h-6 w-32 bg-primary/20 rounded" />
          <div className="h-4 w-48 bg-secondary/20 rounded" />

          <div className="flex items-start space-x-6">
            <div className="h-24 w-24 bg-secondary/20 rounded-full" />
            <div className="space-y-3 flex-1">
              <div className="flex space-x-3">
                <div className="h-8 w-20 bg-surface rounded" />
                <div className="h-8 w-20 bg-surface rounded" />
              </div>
              <div className="h-3 w-40 bg-secondary/20 rounded" />
            </div>
          </div>
        </div>

        {/* Form skeleton */}
        <div className="glass-card p-6 space-y-6">
          <div className="space-y-1">
            <div className="h-6 w-36 bg-primary/20 rounded" />
            <div className="h-4 w-48 bg-secondary/20 rounded" />
          </div>

          <div className="space-y-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-24 bg-secondary/20 rounded" />
                <div className="h-10 w-full bg-surface rounded-lg" />
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <div className="h-9 w-16 bg-primary/20 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}