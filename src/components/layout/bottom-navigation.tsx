"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Home, Grid3X3, User, Settings } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  {
    label: 'home',
    icon: Home,
    href: '/dashboard',
    activePatterns: ['/dashboard'],
  },
  {
    label: 'templates',
    icon: Grid3X3,
    href: '/templates',
    activePatterns: ['/templates', '/editor'],
  },
  {
    label: 'profile',
    icon: User,
    href: '/profile',
    activePatterns: ['/profile'],
  },
  {
    label: 'settings',
    icon: Settings,
    href: '/settings',
    activePatterns: ['/settings', '/favorites', '/downloads'],
  },
] as const

export function BottomNavigation() {
  const t = useTranslations('navigation')
  const pathname = usePathname()

  const isActive = (patterns: readonly string[]) => {
    return patterns.some(pattern => pathname.startsWith(pattern))
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-t border-surface">
      <nav className="flex items-center justify-around px-4 py-3 max-w-lg mx-auto">
        {NAV_ITEMS.map((item, index) => {
          const IconComponent = item.icon
          const active = isActive(item.activePatterns)

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center space-y-1 min-w-0 flex-1"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={cn(
                  "relative p-2 rounded-xl transition-all duration-200",
                  active
                    ? "bg-primary/10"
                    : "hover:bg-surface/50"
                )}
              >
                <IconComponent
                  className={cn(
                    "w-5 h-5 transition-colors",
                    active ? "text-primary" : "text-secondary"
                  )}
                />

                {/* Active indicator */}
                {active && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                  />
                )}
              </motion.div>

              <span
                className={cn(
                  "text-xs font-medium transition-colors truncate",
                  active ? "text-primary" : "text-secondary"
                )}
              >
                {t(item.label)}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}