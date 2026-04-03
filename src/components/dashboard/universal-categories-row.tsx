"use client"
import { useTranslations } from 'next-intl'
import { useTemplates } from '@/hooks/use-templates'
import { TemplateRow } from './template-row'

const UNIVERSAL_CATEGORIES = [
  { category: 'good_morning', key: 'goodMorning' },
  { category: 'birthday', key: 'birthday' },
  { category: 'business', key: 'business' },
  { category: 'political', key: 'political' },
  { category: 'social_awareness', key: 'socialAwareness' },
] as const

export function UniversalCategoriesRow() {
  const t = useTranslations('dashboard')

  return (
    <div className="space-y-8">
      {UNIVERSAL_CATEGORIES.map(({ category, key }) => (
        <UniversalCategoryRow
          key={category}
          category={category}
          title={t(key)}
        />
      ))}
    </div>
  )
}

function UniversalCategoryRow({
  category,
  title,
}: {
  category: string
  title: string
}) {
  const { data: templatesData, isLoading } = useTemplates({
    category,
    religion: 'universal',
    limit: 10,
    sortBy: 'download_count',
  })

  const templates = templatesData?.templates || []

  if (!isLoading && templates.length === 0) return null

  return (
    <TemplateRow
      title={title}
      subtitle={`Create ${title.toLowerCase()} posters`}
      templates={templates}
      isLoading={isLoading}
      showViewAll={templates.length >= 8}
      viewAllHref={`/templates?category=${category}`}
    />
  )
}