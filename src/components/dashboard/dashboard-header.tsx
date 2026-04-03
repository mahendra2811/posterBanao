"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UserProfile } from '@/types/user'

interface DashboardHeaderProps {
  profile: UserProfile | undefined
}

export function DashboardHeader({ profile }: DashboardHeaderProps) {
  const t = useTranslations('dashboard')

  const currentHour = new Date().getHours()
  const greeting = currentHour < 12
    ? t('goodMorning')
    : currentHour < 17
    ? t('goodAfternoon')
    : t('goodEvening')

  const displayName = profile?.person?.name || profile?.user?.email?.split('@')[0] || t('user')
  const avatarUrl = profile?.person?.photo_url
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-4 py-6"
    >
      <div className="flex items-center space-x-3">
        <motion.div
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          <Avatar className="h-12 w-12 border-2 border-primary/20">
            <AvatarImage src={avatarUrl} alt={displayName} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>

          {/* Online indicator */}
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-surface" />
        </motion.div>

        <div className="space-y-0.5">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-secondary"
          >
            {greeting}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-primary truncate max-w-[200px]"
          >
            {displayName}
          </motion.h1>
        </div>
      </div>

      {/* Quick stats or notifications could go here */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center space-x-2"
      >
        {/* Download quota indicator */}
        {profile?.user?.daily_downloads !== undefined && (
          <div className="text-right">
            <p className="text-xs text-secondary">{t('downloadsToday')}</p>
            <p className="text-sm font-medium text-primary">
              {profile.user.daily_downloads}/5
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}