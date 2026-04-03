"use client"
import { useTranslations } from 'next-intl'
import { useDownloadHistory } from '@/hooks/use-downloads'
import { TemplateRow } from './template-row'

export function RecentlyUsedRow() {
  const t = useTranslations('dashboard')

  const { data: historyData, isLoading } = useDownloadHistory({
    limit: 8,
  })

  // Extract templates from download history
  const recentTemplates = historyData?.downloads
    .filter(download => download.templates)
    .map(download => download.templates)
    .slice(0, 8) || []

  return (
    <TemplateRow
      title={t('recentlyUsed')}
      subtitle={t('recentlyUsedSubtitle')}
      templates={recentTemplates}
      isLoading={isLoading}
      showViewAll={recentTemplates.length >= 8}
      viewAllHref="/downloads/history"
      emptyMessage={t('noRecentTemplates')}
    />
  )
}