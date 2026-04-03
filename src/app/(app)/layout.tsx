"use client"

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { BottomNav } from '@/components/layout/bottom-nav'
import { SkeletonCard } from '@/components/common/skeleton-card'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated, user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        // Not authenticated, redirect to login
        router.replace('/login')
      } else if (user && !user.onboarding_completed) {
        // Authenticated but onboarding not complete
        router.replace('/onboarding')
      }
    }
  }, [isAuthenticated, user, isLoading, router])

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-page-light dark:bg-page-dark p-4">
        <div className="max-w-md mx-auto space-y-4">
          <SkeletonCard height="h-32" />
          <SkeletonCard height="h-48" />
          <SkeletonCard height="h-24" />
        </div>
      </div>
    )
  }

  // Don't render anything if not authenticated (will redirect)
  if (!isAuthenticated || (user && !user.onboarding_completed)) {
    return null
  }

  return (
    <div className="min-h-screen bg-page-light dark:bg-page-dark">
      {/* Main content */}
      <main className="pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}