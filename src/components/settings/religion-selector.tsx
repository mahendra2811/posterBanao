"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ChevronDown } from 'lucide-react'
import { useUpdateReligion } from '@/hooks/use-settings'
import { cn } from '@/lib/utils'

const RELIGIONS = [
  { value: 'all', emoji: '🌍' },
  { value: 'hindu', emoji: '🕉️' },
  { value: 'muslim', emoji: '☪️' },
  { value: 'sikh', emoji: '☬' },
  { value: 'christian', emoji: '✝️' },
  { value: 'jain', emoji: '☸️' },
  { value: 'buddhist', emoji: '☸️' },
] as const

type Religion = 'all' | 'hindu' | 'muslim' | 'sikh' | 'christian' | 'jain' | 'buddhist'

interface ReligionSelectorProps {
  currentReligion: Religion
}

export function ReligionSelector({ currentReligion }: ReligionSelectorProps) {
  const t = useTranslations('settings.religion')
  const [isOpen, setIsOpen] = useState(false)
  const updateReligion = useUpdateReligion()

  const currentReligionObj = RELIGIONS.find(religion => religion.value === currentReligion)

  const handleReligionChange = (religion: Religion) => {
    if (religion !== currentReligion) {
      updateReligion.mutate(religion)
    }
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        disabled={updateReligion.isPending}
        className="flex items-center space-x-2 px-3 py-2 bg-surface/50 rounded-lg border border-surface hover:border-primary/30 transition-colors disabled:opacity-50"
      >
        <span className="text-lg">{currentReligionObj?.emoji}</span>
        <span className="text-sm font-medium text-primary capitalize">
          {t(`options.${currentReligion}`)}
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
              className="absolute top-full right-0 mt-2 w-56 bg-surface border border-surface rounded-lg shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto"
            >
              {RELIGIONS.map((religion) => (
                <motion.button
                  key={religion.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleReligionChange(religion.value)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-surface/50 transition-colors",
                    religion.value === currentReligion && "bg-primary/10"
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{religion.emoji}</span>
                    <div>
                      <div className="text-sm font-medium text-primary capitalize">
                        {t(`options.${religion.value}`)}
                      </div>
                      <div className="text-xs text-secondary">
                        {t(`descriptions.${religion.value}`)}
                      </div>
                    </div>
                  </div>

                  {religion.value === currentReligion && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </motion.button>
              ))}

              {/* Info section */}
              <div className="px-4 py-3 bg-blue-50 dark:bg-blue-900/20 border-t border-surface">
                <p className="text-xs text-blue-800 dark:text-blue-200">
                  💡 {t('changeInfo')}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}