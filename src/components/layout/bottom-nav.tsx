"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Home, Grid3X3, Plus, User, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  {
    href: '/dashboard',
    icon: Home,
    labelKey: 'nav.home',
  },
  {
    href: '/templates',
    icon: Grid3X3,
    labelKey: 'nav.templates',
  },
  {
    href: '/editor',
    icon: Plus,
    labelKey: 'nav.create',
    isFAB: true,
  },
  {
    href: '/profile',
    icon: User,
    labelKey: 'nav.profile',
  },
  {
    href: '/settings',
    icon: Settings,
    labelKey: 'nav.settings',
  },
]

export function BottomNav() {
  const pathname = usePathname()
  const t = useTranslations()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/70 dark:bg-white/[0.08] border-t border-white/70 dark:border-white/15 backdrop-blur-xl">
      <div className="flex items-center justify-around h-16 px-4 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
          const Icon = item.icon

          if (item.isFAB) {
            return (
              <Link
                key={item.href}
                href="/templates"
                className="relative -top-3"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-orange-600 to-brand-orange-500 flex items-center justify-center shadow-lg shadow-brand-orange-600/30"
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
              </Link>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center min-w-0 px-2",
              )}
            >
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center space-y-1"
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive
                      ? "text-brand-blue-500"
                      : "text-gray-500 dark:text-gray-400"
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-medium transition-colors line-clamp-1",
                    isActive
                      ? "text-brand-blue-500"
                      : "text-gray-500 dark:text-gray-400"
                  )}
                >
                  {t(item.labelKey)}
                </span>
              </motion.div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}