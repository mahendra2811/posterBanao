"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useProfile } from '@/hooks/use-auth'
import { useCalendarTemplates, useTrendingTemplates } from '@/hooks/use-templates'
import { useFavorites } from '@/hooks/use-favorites'
import { DashboardHeader } from './dashboard-header'
import { HeroEventBanner } from './hero-event-banner'
import { TemplateRow } from './template-row'
import { RecentlyUsedRow } from './recently-used-row'
import { FavoritesRow } from './favorites-row'
import { ReligionFestivalRows } from './religion-festival-rows'
import { UniversalCategoriesRow } from './universal-categories-row'
import { CollapsibleSection } from './collapsible-section'

export function DashboardContent() {
  const t = useTranslations('dashboard')
  const { profile, isLoading: profileLoading } = useProfile()

  // Get user's religion for personalized content
  const userReligion = profile?.user?.religion || 'all'

  // Fetch data
  const { data: calendarData, isLoading: calendarLoading } = useCalendarTemplates({
    religion: userReligion,
    days: 14, // Next 2 weeks
  })

  const { data: trendingData, isLoading: trendingLoading } = useTrendingTemplates({
    religion: userReligion,
    days: 7,
    limit: 10,
  })

  const { data: favoritesData, isLoading: favoritesLoading } = useFavorites({
    limit: 8,
  })

  const isLoading = profileLoading || calendarLoading || trendingLoading

  if (profileLoading) {
    return <div>Loading...</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-24" // Bottom padding for FAB
    >
      {/* Header with greeting and avatar */}
      <DashboardHeader profile={profile} />

      {/* Hero Event Banner - Nearest upcoming event */}
      {calendarData?.nearestEvent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <HeroEventBanner
            event={calendarData.nearestEvent}
            isLoading={calendarLoading}
          />
        </motion.div>
      )}

      {/* Recently Used Templates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <RecentlyUsedRow />
      </motion.div>

      {/* Favorites */}
      {favoritesData && favoritesData.templates.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <FavoritesRow
            favorites={favoritesData.templates}
            isLoading={favoritesLoading}
          />
        </motion.div>
      )}

      {/* Trending Templates */}
      {trendingData && trendingData.templates.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <TemplateRow
            title={t('trending')}
            subtitle={t('trendingSubtitle')}
            templates={trendingData.templates}
            isLoading={trendingLoading}
            showViewAll
            viewAllHref="/templates?sort=trending"
          />
        </motion.div>
      )}

      {/* Religion-Based Festival Rows */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <ReligionFestivalRows
          userReligion={userReligion}
          upcomingEvents={calendarData?.groupedByDate || {}}
        />
      </motion.div>

      {/* Universal Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <UniversalCategoriesRow />
      </motion.div>

      {/* Other Festivals (Collapsed by default) */}
      {userReligion !== 'all' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <CollapsibleSection
            title={t('otherFestivals')}
            subtitle={t('otherFestivalsSubtitle')}
            defaultExpanded={false}
          >
            <ReligionFestivalRows
              userReligion="all"
              upcomingEvents={calendarData?.groupedByDate || {}}
              excludeReligion={userReligion}
            />
          </CollapsibleSection>
        </motion.div>
      )}
    </motion.div>
  )
}