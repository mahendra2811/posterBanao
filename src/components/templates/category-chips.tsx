"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface CategoryChipsProps {
  selectedCategory?: string
  selectedReligion?: string
}

const POPULAR_CATEGORIES = [
  { key: 'all', category: undefined, religion: undefined },
  { key: 'hindu_festivals', category: 'hindu_festival', religion: 'hindu' },
  { key: 'muslim_festivals', category: 'muslim_festival', religion: 'muslim' },
  { key: 'sikh_festivals', category: 'sikh_festival', religion: 'sikh' },
  { key: 'christian_festivals', category: 'christian_festival', religion: 'christian' },
  { key: 'good_morning', category: 'good_morning', religion: 'universal' },
  { key: 'birthday', category: 'birthday', religion: 'universal' },
  { key: 'business', category: 'business', religion: 'universal' },
  { key: 'political', category: 'political', religion: 'universal' },
] as const

export function CategoryChips({ selectedCategory, selectedReligion }: CategoryChipsProps) {
  const t = useTranslations('categories')
  const router = useRouter()

  const handleCategoryClick = (category?: string, religion?: string) => {
    const url = new URL(window.location.href)

    // Clear existing filters
    url.searchParams.delete('category')
    url.searchParams.delete('religion')
    url.searchParams.delete('page')

    // Set new filters
    if (category) url.searchParams.set('category', category)
    if (religion && religion !== 'universal') url.searchParams.set('religion', religion)

    router.push(url.toString())
  }

  const isActive = (category?: string, religion?: string) => {
    if (!category && !religion) {
      return !selectedCategory && (!selectedReligion || selectedReligion === 'all')
    }
    return selectedCategory === category && (selectedReligion === religion || religion === 'universal')
  }

  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex space-x-3 pb-2 min-w-max px-1">
        {POPULAR_CATEGORIES.map(({ key, category, religion }, index) => (
          <motion.button
            key={key}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCategoryClick(category, religion)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
              isActive(category, religion)
                ? "bg-primary text-white shadow-lg"
                : "bg-surface/60 text-secondary hover:bg-surface hover:text-primary border border-surface"
            )}
          >
            {t(key)}
          </motion.button>
        ))}

        {/* Trending chip */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: POPULAR_CATEGORIES.length * 0.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const url = new URL(window.location.href)
            url.searchParams.set('sort', 'trending')
            url.searchParams.delete('page')
            router.push(url.toString())
          }}
          className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gradient-to-r from-accent/20 to-primary/20 text-accent border border-accent/30 hover:from-accent/30 hover:to-primary/30 transition-all duration-200"
        >
          🔥 {t('trending')}
        </motion.button>

        {/* Upcoming events chip */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: (POPULAR_CATEGORIES.length + 1) * 0.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push('/templates/calendar')}
          className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gradient-to-r from-green-500/20 to-blue-500/20 text-green-600 dark:text-green-400 border border-green-500/30 hover:from-green-500/30 hover:to-blue-500/30 transition-all duration-200"
        >
          📅 {t('upcoming')}
        </motion.button>
      </div>
    </div>
  )
}