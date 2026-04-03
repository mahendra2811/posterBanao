"use client"
import { motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { CalendarDays, Clock, Users } from 'lucide-react'
import Link from 'next/link'
import { Template } from '@/types/template'
import { cn } from '@/lib/utils'

interface HeroEventBannerProps {
  event: Template
  isLoading?: boolean
}

export function HeroEventBanner({ event, isLoading }: HeroEventBannerProps) {
  const t = useTranslations('dashboard')
  const locale = useLocale()

  if (isLoading) {
    return <HeroEventBannerSkeleton />
  }

  // Calculate days until event
  const eventDate = new Date(event.event_date!)
  const today = new Date()
  const daysUntil = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  const title = locale === 'hi' ? event.title_hi : event.title_en
  const isToday = daysUntil === 0
  const isTomorrow = daysUntil === 1

  const timeText = isToday
    ? t('today')
    : isTomorrow
    ? t('tomorrow')
    : t('daysLeft', { days: daysUntil })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative mx-4 overflow-hidden rounded-2xl"
    >
      <Link href={`/templates?event=${event.event}`}>
        <div className="glass-card p-6 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 border border-primary/20">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="h-full w-full bg-gradient-to-r from-primary to-accent" />
          </div>

          <div className="relative z-10 space-y-4">
            {/* Event badge */}
            <div className="flex items-center justify-between">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium",
                  isToday
                    ? "bg-accent/20 text-accent border border-accent/30"
                    : "bg-primary/20 text-primary border border-primary/30"
                )}
              >
                <CalendarDays className="w-3 h-3 mr-1.5" />
                {t('upcomingEvent')}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center text-xs text-secondary"
              >
                <Clock className="w-3 h-3 mr-1" />
                {timeText}
              </motion.div>
            </div>

            {/* Event title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-2">
                {title}
              </h2>
              <p className="text-sm text-secondary">
                {t('createPosterFor', { event: title })}
              </p>
            </motion.div>

            {/* Event stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-between pt-2"
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-xs text-secondary">
                  <Users className="w-3 h-3 mr-1" />
                  {t('templatesAvailable', { count: event.template_count || 10 })}
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-primary/20 rounded-lg border border-primary/30"
              >
                <span className="text-sm font-medium text-primary">
                  {t('browseTemplates')}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function HeroEventBannerSkeleton() {
  return (
    <div className="mx-4 rounded-2xl overflow-hidden">
      <div className="glass-card p-6 animate-pulse">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-6 w-24 bg-primary/20 rounded-full" />
            <div className="h-4 w-16 bg-secondary/20 rounded" />
          </div>

          <div className="space-y-2">
            <div className="h-8 w-48 bg-primary/20 rounded" />
            <div className="h-4 w-32 bg-secondary/20 rounded" />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="h-4 w-28 bg-secondary/20 rounded" />
            <div className="h-8 w-24 bg-primary/20 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}