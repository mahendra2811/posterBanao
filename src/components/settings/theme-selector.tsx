"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ChevronDown, Sun, Moon, Monitor } from 'lucide-react'
import { useUpdateTheme } from '@/hooks/use-settings'
import { cn } from '@/lib/utils'

const THEMES = [
  {
    value: 'light',
    label: 'Light',
    icon: <Sun className="w-4 h-4" />,
    description: 'Light mode'
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: <Moon className="w-4 h-4" />,
    description: 'Dark mode'
  },
  {
    value: 'system',
    label: 'System',
    icon: <Monitor className="w-4 h-4" />,
    description: 'Follow system'
  },
] as const

type Theme = 'light' | 'dark' | 'system'

interface ThemeSelectorProps {
  currentTheme: Theme
}

export function ThemeSelector({ currentTheme }: ThemeSelectorProps) {
  const t = useTranslations('settings.theme')
  const [isOpen, setIsOpen] = useState(false)
  const updateTheme = useUpdateTheme()

  const currentThemeObj = THEMES.find(theme => theme.value === currentTheme)

  const handleThemeChange = (theme: Theme) => {
    if (theme !== currentTheme) {
      updateTheme.mutate(theme)
    }
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        disabled={updateTheme.isPending}
        className="flex items-center space-x-2 px-3 py-2 bg-surface/50 rounded-lg border border-surface hover:border-primary/30 transition-colors disabled:opacity-50"
      >
        {currentThemeObj?.icon}
        <span className="text-sm font-medium text-primary">
          {t(currentTheme)}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-secondary" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full right-0 mt-2 w-48 bg-surface border border-surface rounded-lg shadow-lg z-50 overflow-hidden"
            >
              {THEMES.map((theme) => (
                <motion.button
                  key={theme.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleThemeChange(theme.value)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-surface/50 transition-colors",
                    theme.value === currentTheme && "bg-primary/10"
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-secondary">
                      {theme.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-primary">
                        {t(theme.value)}
                      </div>
                      <div className="text-xs text-secondary">
                        {t(`descriptions.${theme.value}`)}
                      </div>
                    </div>
                  </div>

                  {theme.value === currentTheme && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}