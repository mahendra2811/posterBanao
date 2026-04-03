"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ChevronDown, X } from 'lucide-react'
import { TemplateFilters as TemplateFiltersType } from '@/types/template'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

interface TemplateFiltersProps {
  currentFilters: TemplateFiltersType
  onFiltersChange: (filters: Partial<TemplateFiltersType>) => void
}

const CATEGORIES = [
  'hindu_festival',
  'muslim_festival',
  'sikh_festival',
  'christian_festival',
  'good_morning',
  'birthday',
  'business',
  'political',
  'social_awareness',
] as const

const RELIGIONS = [
  'all',
  'hindu',
  'muslim',
  'sikh',
  'christian',
  'jain',
  'buddhist',
  'universal',
] as const

const SORT_OPTIONS = [
  'sort_order',
  'download_count',
  'view_count',
  'created_at',
] as const

export function TemplateFilters({ currentFilters, onFiltersChange }: TemplateFiltersProps) {
  const t = useTranslations('filters')

  const [localFilters, setLocalFilters] = useState(currentFilters)
  const [expandedSections, setExpandedSections] = useState<string[]>(['category', 'religion'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const updateFilter = (key: keyof TemplateFiltersType, value: any) => {
    const newFilters = { ...localFilters, [key]: value }
    setLocalFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const clearAllFilters = () => {
    const clearedFilters = { religion: 'all', sortBy: 'sort_order' }
    setLocalFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const hasActiveFilters = Object.entries(localFilters).some(([key, value]) => {
    if (key === 'religion') return value && value !== 'all'
    if (key === 'sortBy') return value && value !== 'sort_order'
    return value && value !== '' && value !== null && value !== undefined
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-primary">{t('filters')}</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-sm text-secondary hover:text-primary"
          >
            <X className="w-4 h-4 mr-1" />
            {t('clear')}
          </Button>
        )}
      </div>

      {/* Sort */}
      <FilterSection
        title={t('sortBy')}
        isExpanded={expandedSections.includes('sort')}
        onToggle={() => toggleSection('sort')}
      >
        <RadioGroup
          value={localFilters.sortBy || 'sort_order'}
          onValueChange={(value) => updateFilter('sortBy', value)}
        >
          {SORT_OPTIONS.map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`sort-${option}`} />
              <Label htmlFor={`sort-${option}`} className="text-sm">
                {t(`sort.${option}`)}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>

      {/* Religion */}
      <FilterSection
        title={t('religion')}
        isExpanded={expandedSections.includes('religion')}
        onToggle={() => toggleSection('religion')}
      >
        <RadioGroup
          value={localFilters.religion || 'all'}
          onValueChange={(value) => updateFilter('religion', value)}
        >
          {RELIGIONS.map((religion) => (
            <div key={religion} className="flex items-center space-x-2">
              <RadioGroupItem value={religion} id={`religion-${religion}`} />
              <Label htmlFor={`religion-${religion}`} className="text-sm capitalize">
                {t(`religions.${religion}`)}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>

      {/* Category */}
      <FilterSection
        title={t('category')}
        isExpanded={expandedSections.includes('category')}
        onToggle={() => toggleSection('category')}
      >
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="category-all"
              checked={!localFilters.category}
              onCheckedChange={() => updateFilter('category', undefined)}
            />
            <Label htmlFor="category-all" className="text-sm">
              {t('allCategories')}
            </Label>
          </div>

          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={localFilters.category === category}
                onCheckedChange={(checked) => {
                  updateFilter('category', checked ? category : undefined)
                }}
              />
              <Label htmlFor={`category-${category}`} className="text-sm">
                {t(`categories.${category}`)}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Orientation */}
      <FilterSection
        title={t('orientation')}
        isExpanded={expandedSections.includes('orientation')}
        onToggle={() => toggleSection('orientation')}
      >
        <RadioGroup
          value={localFilters.orientation || 'all'}
          onValueChange={(value) => updateFilter('orientation', value === 'all' ? undefined : value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="orientation-all" />
            <Label htmlFor="orientation-all" className="text-sm">
              {t('allOrientations')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="vertical" id="orientation-vertical" />
            <Label htmlFor="orientation-vertical" className="text-sm">
              {t('vertical')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="horizontal" id="orientation-horizontal" />
            <Label htmlFor="orientation-horizontal" className="text-sm">
              {t('horizontal')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="square" id="orientation-square" />
            <Label htmlFor="orientation-square" className="text-sm">
              {t('square')}
            </Label>
          </div>
        </RadioGroup>
      </FilterSection>

      {/* Event Date */}
      <FilterSection
        title={t('eventTiming')}
        isExpanded={expandedSections.includes('timing')}
        onToggle={() => toggleSection('timing')}
      >
        <RadioGroup
          value={localFilters.eventTiming || 'all'}
          onValueChange={(value) => updateFilter('eventTiming', value === 'all' ? undefined : value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="timing-all" />
            <Label htmlFor="timing-all" className="text-sm">
              {t('allTimes')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="upcoming" id="timing-upcoming" />
            <Label htmlFor="timing-upcoming" className="text-sm">
              {t('upcomingEvents')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="this_month" id="timing-month" />
            <Label htmlFor="timing-month" className="text-sm">
              {t('thisMonth')}
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="anytime" id="timing-anytime" />
            <Label htmlFor="timing-anytime" className="text-sm">
              {t('anytime')}
            </Label>
          </div>
        </RadioGroup>
      </FilterSection>
    </div>
  )
}

function FilterSection({
  title,
  children,
  isExpanded,
  onToggle,
}: {
  title: string
  children: React.ReactNode
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="space-y-3">
      <motion.button
        onClick={onToggle}
        className="flex items-center justify-between w-full p-2 -m-2 hover:bg-surface/30 rounded-lg transition-colors"
        whileTap={{ scale: 0.98 }}
      >
        <h4 className="text-sm font-medium text-primary">{title}</h4>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-secondary" />
        </motion.div>
      </motion.button>

      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="pl-2">
          {children}
        </div>
      </motion.div>
    </div>
  )
}