"use client"

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 pb-24 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center justify-between px-4 py-6">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 bg-secondary/20 rounded-full" />
          <div className="space-y-2">
            <div className="h-4 w-20 bg-secondary/20 rounded" />
            <div className="h-5 w-32 bg-primary/20 rounded" />
          </div>
        </div>
        <div className="text-right space-y-1">
          <div className="h-3 w-16 bg-secondary/20 rounded" />
          <div className="h-4 w-8 bg-primary/20 rounded" />
        </div>
      </div>

      {/* Hero banner skeleton */}
      <div className="mx-4">
        <div className="glass-card p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-6 w-24 bg-primary/20 rounded-full" />
              <div className="h-4 w-16 bg-secondary/20 rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-8 w-48 bg-primary/20 rounded" />
              <div className="h-4 w-32 bg-secondary/20 rounded" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="h-4 w-28 bg-secondary/20 rounded" />
              <div className="h-8 w-24 bg-primary/20 rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Template rows skeleton */}
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="space-y-4">
          {/* Row header */}
          <div className="flex items-center justify-between px-4">
            <div className="space-y-2">
              <div className="h-5 w-32 bg-primary/20 rounded" />
              <div className="h-3 w-24 bg-secondary/20 rounded" />
            </div>
            <div className="h-5 w-16 bg-secondary/20 rounded" />
          </div>

          {/* Template cards */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-4 px-4 pb-2">
              {Array.from({ length: 5 }).map((_, cardIndex) => (
                <div key={cardIndex} className="flex-shrink-0 w-36">
                  <div className="glass-card overflow-hidden">
                    <div className="h-24 bg-secondary/20" />
                    <div className="p-3 space-y-2">
                      <div className="h-4 w-full bg-primary/20 rounded" />
                      <div className="h-3 w-3/4 bg-secondary/20 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}