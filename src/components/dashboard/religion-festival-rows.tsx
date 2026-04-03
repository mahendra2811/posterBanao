"use client"
import { useTranslations } from 'next-intl'
import { useTemplates } from '@/hooks/use-templates'
import { Template } from '@/types/template'
import { TemplateRow } from './template-row'

type Religion = 'hindu' | 'muslim' | 'sikh' | 'christian' | 'jain' | 'buddhist' | 'all'

interface ReligionFestivalRowsProps {
  userReligion: Religion
  upcomingEvents: Record<string, Template[]>
  excludeReligion?: Religion
}

const RELIGION_CATEGORIES = [
  { religion: 'hindu', key: 'hinduFestivals' },
  { religion: 'muslim', key: 'muslimFestivals' },
  { religion: 'sikh', key: 'sikhFestivals' },
  { religion: 'christian', key: 'christianFestivals' },
  { religion: 'jain', key: 'jainFestivals' },
  { religion: 'buddhist', key: 'buddhistFestivals' },
] as const

export function ReligionFestivalRows({
  userReligion,
  upcomingEvents,
  excludeReligion,
}: ReligionFestivalRowsProps) {
  const t = useTranslations('dashboard')

  // Get upcoming events as templates for quick display
  const upcomingTemplates = Object.values(upcomingEvents).flat().slice(0, 10)

  // Filter categories based on user religion and exclusions
  const categoriesToShow = RELIGION_CATEGORIES.filter(category => {
    if (excludeReligion && category.religion === excludeReligion) return false
    if (userReligion === 'all') return true
    return category.religion === userReligion
  })

  if (categoriesToShow.length === 0) return null

  return (
    <div className="space-y-8">
      {/* Upcoming events from user's religion */}
      {upcomingTemplates.length > 0 && (
        <TemplateRow
          title={t('upcomingEvents')}
          subtitle={t('upcomingEventsSubtitle')}
          templates={upcomingTemplates}
          showViewAll
          viewAllHref="/templates/calendar"
        />
      )}

      {/* Religion-specific categories */}
      {categoriesToShow.map(({ religion, key }) => (
        <ReligionCategoryRow
          key={religion}
          religion={religion}
          title={t(key)}
          isUserReligion={religion === userReligion}
        />
      ))}
    </div>
  )
}

function ReligionCategoryRow({
  religion,
  title,
  isUserReligion,
}: {
  religion: Religion
  title: string
  isUserReligion: boolean
}) {
  const { data: templatesData, isLoading } = useTemplates({
    religion,
    limit: 10,
    sortBy: 'download_count',
  })

  const templates = templatesData?.templates || []

  if (!isLoading && templates.length === 0) return null

  return (
    <TemplateRow
      title={title}
      subtitle={isUserReligion ? undefined : `Explore ${title.toLowerCase()}`}
      templates={templates}
      isLoading={isLoading}
      showViewAll={templates.length >= 8}
      viewAllHref={`/templates?religion=${religion}`}
    />
  )
}