"use client"
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Template } from '@/types/template'
import { TemplateCard } from '@/components/templates/template-card'
import { TemplateCardSkeleton } from '@/components/templates/template-card-skeleton'

interface TemplateRowProps {
  title: string
  subtitle?: string
  templates: Template[]
  isLoading?: boolean
  showViewAll?: boolean
  viewAllHref?: string
  emptyMessage?: string
}

export function TemplateRow({
  title,
  subtitle,
  templates,
  isLoading,
  showViewAll = false,
  viewAllHref,
  emptyMessage,
}: TemplateRowProps) {
  if (isLoading) {
    return <TemplateRowSkeleton title={title} subtitle={subtitle} />
  }

  if (!templates || templates.length === 0) {
    return emptyMessage ? (
      <div className="px-4">
        <div className="glass-card p-8 text-center">
          <p className="text-secondary">{emptyMessage}</p>
        </div>
      </div>
    ) : null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Section header */}
      <div className="flex items-center justify-between px-4">
        <div>
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          {subtitle && (
            <p className="text-sm text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>

        {showViewAll && viewAllHref && (
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link
              href={viewAllHref}
              className="flex items-center space-x-1 text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </div>

      {/* Horizontal scroll container */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4 px-4 pb-2">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex-shrink-0 w-36"
            >
              <TemplateCard
                template={template}
                size="small"
                showFavorite
                showStats={false}
              />
            </motion.div>
          ))}

          {/* View all card */}
          {showViewAll && viewAllHref && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: templates.length * 0.05 }}
              className="flex-shrink-0 w-36"
            >
              <Link href={viewAllHref}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-card h-full min-h-[160px] flex flex-col items-center justify-center space-y-2 text-center hover:border-primary/30 transition-colors"
                >
                  <div className="p-2 bg-primary/10 rounded-full">
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-primary">View All</p>
                  <p className="text-xs text-secondary px-2">
                    See more templates
                  </p>
                </motion.div>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function TemplateRowSkeleton({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4">
        <div>
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          {subtitle && (
            <p className="text-sm text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="h-5 w-16 bg-secondary/20 rounded animate-pulse" />
      </div>

      {/* Skeleton cards */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4 px-4 pb-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex-shrink-0 w-36">
              <TemplateCardSkeleton size="small" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}