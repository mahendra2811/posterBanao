"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ChevronDown } from 'lucide-react'
import { useUpdateLanguage } from '@/hooks/use-settings'
import { cn } from '@/lib/utils'

const LANGUAGES = [
  { value: 'en', label: 'English', nativeLabel: 'English' },
  { value: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
] as const

type Language = 'en' | 'hi'

interface LanguageSelectorProps {
  currentLanguage: Language
}

export function LanguageSelector({ currentLanguage }: LanguageSelectorProps) {
  const t = useTranslations('settings.language')
  const [isOpen, setIsOpen] = useState(false)
  const updateLanguage = useUpdateLanguage()

  const currentLang = LANGUAGES.find(lang => lang.value === currentLanguage)

  const handleLanguageChange = (language: Language) => {
    if (language !== currentLanguage) {
      updateLanguage.mutate(language)
    }
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        disabled={updateLanguage.isPending}
        className="flex items-center space-x-2 px-3 py-2 bg-surface/50 rounded-lg border border-surface hover:border-primary/30 transition-colors disabled:opacity-50"
      >
        <span className="text-sm font-medium text-primary">
          {currentLang?.nativeLabel}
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
              {LANGUAGES.map((language) => (
                <motion.button
                  key={language.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLanguageChange(language.value)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-surface/50 transition-colors",
                    language.value === currentLanguage && "bg-primary/10"
                  )}
                >
                  <div>
                    <div className="text-sm font-medium text-primary">
                      {language.nativeLabel}
                    </div>
                    <div className="text-xs text-secondary">
                      {language.label}
                    </div>
                  </div>

                  {language.value === currentLanguage && (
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