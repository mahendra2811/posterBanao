"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Search, SlidersHorizontal, Grid, List } from 'lucide-react'
import { useInfiniteTemplates } from '@/hooks/use-templates'
import { useProfile } from '@/hooks/use-auth'
import { TemplateCard } from './template-card'
import { TemplateCardSkeleton } from './template-card-skeleton'
import { TemplateFilters } from './template-filters'
import { CategoryChips } from './category-chips'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface TemplateGalleryProps {
  searchParams: {
    category?: string
    religion?: string
    search?: string
    event?: string
    sort?: string
    page?: string
  }
}

export function TemplateGallery({ searchParams }: TemplateGalleryProps) {
  const t = useTranslations('templates')
  const { profile } = useProfile()

  // UI State
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchInput, setSearchInput] = useState(searchParams.search || '')

  // Build filters from URL params and user profile
  const filters = {
    category: searchParams.category,
    religion: searchParams.religion || profile?.user?.religion || 'all',
    search: searchParams.search,
    event: searchParams.event,
    sortBy: searchParams.sort || 'sort_order',
    limit: 20,
  }

  // Fetch templates with infinite scroll
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteTemplates(filters)

  // Flatten all pages into single array
  const allTemplates = data?.pages.flatMap(page => page.templates) || []
  const totalCount = data?.pages[0]?.pagination.total || 0

  // Handle search input
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)
    const searchValue = formData.get('search') as string

    // Update URL with search params
    const url = new URL(window.location.href)
    if (searchValue.trim()) {
      url.searchParams.set('search', searchValue.trim())
    } else {
      url.searchParams.delete('search')
    }
    window.history.pushState({}, '', url.toString())
  }

  // Load more on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000 &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-lg font-medium text-primary">
            {t('errorLoading')}
          </p>
          <p className="text-sm text-secondary">
            {error?.message || t('tryAgain')}
          </p>
          <Button onClick={() => window.location.reload()}>
            {t('refresh')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4 space-y-4">
          {/* Search and view controls */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <form onSubmit={handleSearchSubmit} className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary" />
                <Input
                  name="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="pl-10 pr-4"
                />
              </div>
            </form>

            {/* Filter toggle */}
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "relative",
                  showFilters && "bg-primary/10 border-primary/30"
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </motion.div>

            {/* View mode toggle */}
            <div className="flex border border-surface rounded-lg p-1">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={cn(
                  "p-1.5 rounded transition-colors",
                  viewMode === 'grid'
                    ? "bg-primary/10 text-primary"
                    : "text-secondary hover:text-primary"
                )}
              >
                <Grid className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('list')}
                className={cn(
                  "p-1.5 rounded transition-colors",
                  viewMode === 'list'
                    ? "bg-primary/10 text-primary"
                    : "text-secondary hover:text-primary"
                )}
              >
                <List className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Category chips */}
          <CategoryChips
            selectedCategory={filters.category}
            selectedReligion={filters.religion}
          />

          {/* Results count */}
          <div className="flex items-center justify-between text-sm">
            <p className="text-secondary">
              {isLoading ? t('loading') : t('templatesFound', { count: totalCount })}
            </p>
            {filters.search && (
              <p className="text-primary">
                {t('searchingFor', { term: filters.search })}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar filters */}
        {showFilters && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="flex-shrink-0 border-r border-surface bg-surface/30 overflow-y-auto max-h-screen"
          >
            <div className="p-4">
              <TemplateFilters
                currentFilters={filters}
                onFiltersChange={(newFilters) => {
                  // Update URL with new filters
                  const url = new URL(window.location.href)
                  Object.entries(newFilters).forEach(([key, value]) => {
                    if (value && value !== 'all') {
                      url.searchParams.set(key, value.toString())
                    } else {
                      url.searchParams.delete(key)
                    }
                  })
                  window.history.pushState({}, '', url.toString())
                }}
              />
            </div>
          </motion.aside>
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="p-4">
            {isLoading && allTemplates.length === 0 ? (
              <TemplateGrid isLoading />
            ) : allTemplates.length === 0 ? (
              <EmptyState filters={filters} />
            ) : (
              <>
                <TemplateGrid
                  templates={allTemplates}
                  viewMode={viewMode}
                  isLoading={isFetchingNextPage}
                />

                {/* Load more */}
                {hasNextPage && (
                  <div className="flex justify-center mt-8">
                    <Button
                      onClick={() => fetchNextPage()}
                      disabled={isFetchingNextPage}
                      variant="outline"
                    >
                      {isFetchingNextPage ? t('loading') : t('loadMore')}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function TemplateGrid({
  templates = [],
  viewMode = 'grid',
  isLoading = false,
}: {
  templates?: any[]
  viewMode?: 'grid' | 'list'
  isLoading?: boolean
}) {
  const skeletonCount = 20

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
          >
            <TemplateCard template={template} variant="list" showFavorite showStats />
          </motion.div>
        ))}
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <TemplateCardSkeleton key={`skeleton-${i}`} variant="list" />
          ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {templates.map((template, index) => (
        <motion.div
          key={template.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.02 }}
        >
          <TemplateCard template={template} showFavorite showStats />
        </motion.div>
      ))}
      {isLoading &&
        Array.from({ length: skeletonCount }).map((_, i) => (
          <TemplateCardSkeleton key={`skeleton-${i}`} />
        ))}
    </div>
  )
}

function EmptyState({ filters }: { filters: any }) {
  const t = useTranslations('templates')

  return (
    <div className="text-center py-12">
      <div className="glass-card p-8 max-w-md mx-auto">
        <div className="space-y-4">
          <div className="text-6xl">🔍</div>
          <h3 className="text-lg font-semibold text-primary">
            {t('noTemplatesFound')}
          </h3>
          <p className="text-sm text-secondary">
            {filters.search
              ? t('noSearchResults', { term: filters.search })
              : t('tryDifferentFilters')}
          </p>
          <Button
            variant="outline"
            onClick={() => {
              window.history.pushState({}, '', '/templates')
              window.location.reload()
            }}
          >
            {t('clearFilters')}
          </Button>
        </div>
      </div>
    </div>
  )
}