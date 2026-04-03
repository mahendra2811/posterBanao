"use client"
import { usePathname } from 'next/navigation'
import { BottomNavigation } from './bottom-navigation'
import { FloatingActionButton } from './floating-action-button'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname()

  // Pages that should show the bottom navigation
  const showNavigation = [
    '/dashboard',
    '/templates',
    '/profile',
    '/settings',
    '/favorites',
    '/downloads',
  ].some(path => pathname.startsWith(path))

  // Pages where FAB should be hidden (e.g., editor, share)
  const hideFAB = [
    '/editor',
    '/share',
    '/auth',
    '/',
  ].some(path => pathname.startsWith(path))

  return (
    <>
      {children}

      {/* Bottom Navigation */}
      {showNavigation && <BottomNavigation />}

      {/* Floating Action Button */}
      {showNavigation && !hideFAB && <FloatingActionButton />}

      {/* Bottom padding for content when navigation is visible */}
      {showNavigation && <div className="h-20" />}
    </>
  )
}