"use client"
import { useTranslations } from 'next-intl'
import { Template } from '@/types/template'
import { TemplateRow } from './template-row'

interface FavoritesRowProps {
  favorites: (Template & { favorited_at: string; favorite_id: string })[]
  isLoading?: boolean
}

export function FavoritesRow({ favorites, isLoading }: FavoritesRowProps) {
  const t = useTranslations('dashboard')

  // Extract just the template data for the row
  const templates = favorites.map(fav => ({
    ...fav,
    // Remove the favorites-specific fields to match Template interface
    favorited_at: undefined,
    favorite_id: undefined,
  })) as Template[]

  return (
    <TemplateRow
      title={t('favorites')}
      subtitle={t('favoritesSubtitle')}
      templates={templates}
      isLoading={isLoading}
      showViewAll={favorites.length >= 8}
      viewAllHref="/favorites"
      emptyMessage={t('noFavorites')}
    />
  )
}