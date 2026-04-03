"use client"

export function ShareSkeleton() {
  return (
    <div className="min-h-screen bg-page">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4 animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="h-10 w-10 bg-surface rounded-lg" />
            <div className="flex-1 space-y-1">
              <div className="h-5 w-24 bg-primary/20 rounded" />
              <div className="h-4 w-40 bg-secondary/20 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="px-4 py-6 space-y-8 max-w-md mx-auto animate-pulse">
        {/* Success message skeleton */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full mx-auto" />
          <div className="space-y-2">
            <div className="h-6 w-32 bg-primary/20 rounded mx-auto" />
            <div className="h-4 w-48 bg-secondary/20 rounded mx-auto" />
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="h-4 w-40 bg-blue-200 dark:bg-blue-800 rounded mx-auto" />
          </div>
        </div>

        {/* Poster preview skeleton */}
        <div className="space-y-4">
          <div className="h-6 w-28 bg-primary/20 rounded mx-auto" />
          <div className="relative bg-surface/30 rounded-lg overflow-hidden">
            <div className="aspect-[3/4] bg-secondary/20" />
          </div>
          <div className="flex justify-between">
            <div className="h-4 w-16 bg-secondary/20 rounded" />
            <div className="h-4 w-20 bg-secondary/20 rounded" />
          </div>
          <div className="h-10 w-full bg-surface rounded-lg" />
        </div>

        {/* Share grid skeleton */}
        <div className="space-y-4">
          <div className="h-6 w-20 bg-primary/20 rounded mx-auto" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card p-6">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 bg-secondary/20 rounded-xl" />
                  <div className="text-center space-y-1">
                    <div className="h-4 w-16 bg-primary/20 rounded" />
                    <div className="h-3 w-20 bg-secondary/20 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions skeleton */}
        <div className="space-y-3">
          <div className="h-12 w-full bg-primary/20 rounded-lg" />
          <div className="h-10 w-full bg-surface rounded-lg" />
        </div>

        {/* Tips skeleton */}
        <div className="p-4 bg-accent/10 rounded-lg space-y-2">
          <div className="h-4 w-20 bg-accent/30 rounded" />
          <div className="space-y-1">
            <div className="h-3 w-full bg-secondary/20 rounded" />
            <div className="h-3 w-4/5 bg-secondary/20 rounded" />
            <div className="h-3 w-3/4 bg-secondary/20 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}