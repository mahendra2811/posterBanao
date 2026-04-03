"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import {
  ArrowLeft,
  Globe,
  Moon,
  Sun,
  Monitor,
  Heart,
  Download,
  LogOut,
  Trash2,
  Info,
  Shield,
  FileText,
  ChevronRight,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useProfile, useAuth } from '@/hooks/use-auth'
import { useUpdateLanguage, useUpdateTheme, useUpdateReligion, useDeleteAccount } from '@/hooks/use-settings'
import { LanguageSelector } from './language-selector'
import { ThemeSelector } from './theme-selector'
import { ReligionSelector } from './religion-selector'
import { DeleteAccountModal } from './delete-account-modal'
import { Button } from '@/components/ui/button'

export function SettingsContent() {
  const t = useTranslations('settings')
  const locale = useLocale()
  const router = useRouter()
  const { profile } = useProfile()
  const { signOut } = useAuth()

  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const userTheme = profile?.user?.theme || 'system'
  const userReligion = profile?.user?.religion || 'all'

  const handleSignOut = () => {
    signOut()
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-4">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.back()}
                className="text-secondary hover:text-primary"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </motion.div>

            <div>
              <h1 className="text-xl font-semibold text-primary">
                {t('title')}
              </h1>
              <p className="text-sm text-secondary">
                {t('subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 max-w-2xl mx-auto">
        {/* Preferences Section */}
        <SettingsSection title={t('sections.preferences')}>
          {/* Language */}
          <SettingsRow
            icon={<Globe className="w-5 h-5" />}
            title={t('language.title')}
            subtitle={t('language.subtitle')}
            action={<LanguageSelector currentLanguage={locale as 'en' | 'hi'} />}
          />

          {/* Theme */}
          <SettingsRow
            icon={getThemeIcon(userTheme)}
            title={t('theme.title')}
            subtitle={t('theme.subtitle')}
            action={<ThemeSelector currentTheme={userTheme} />}
          />

          {/* Religion */}
          <SettingsRow
            icon={<Heart className="w-5 h-5" />}
            title={t('religion.title')}
            subtitle={t('religion.subtitle')}
            action={<ReligionSelector currentReligion={userReligion} />}
          />
        </SettingsSection>

        {/* Content Section */}
        <SettingsSection title={t('sections.content')}>
          {/* Download History */}
          <SettingsRow
            icon={<Download className="w-5 h-5" />}
            title={t('downloads.title')}
            subtitle={t('downloads.subtitle')}
            action={<ChevronRight className="w-5 h-5 text-secondary" />}
            onClick={() => router.push('/downloads/history')}
            clickable
          />

          {/* Favorites */}
          <SettingsRow
            icon={<Heart className="w-5 h-5" />}
            title={t('favorites.title')}
            subtitle={t('favorites.subtitle')}
            action={<ChevronRight className="w-5 h-5 text-secondary" />}
            onClick={() => router.push('/favorites')}
            clickable
          />
        </SettingsSection>

        {/* Support Section */}
        <SettingsSection title={t('sections.support')}>
          {/* About */}
          <SettingsRow
            icon={<Info className="w-5 h-5" />}
            title={t('about.title')}
            subtitle={t('about.subtitle')}
            action={<ChevronRight className="w-5 h-5 text-secondary" />}
            onClick={() => router.push('/about')}
            clickable
          />

          {/* Privacy Policy */}
          <SettingsRow
            icon={<Shield className="w-5 h-5" />}
            title={t('privacy.title')}
            subtitle={t('privacy.subtitle')}
            action={<ChevronRight className="w-5 h-5 text-secondary" />}
            onClick={() => window.open('/privacy', '_blank')}
            clickable
          />

          {/* Terms of Service */}
          <SettingsRow
            icon={<FileText className="w-5 h-5" />}
            title={t('terms.title')}
            subtitle={t('terms.subtitle')}
            action={<ChevronRight className="w-5 h-5 text-secondary" />}
            onClick={() => window.open('/terms', '_blank')}
            clickable
          />
        </SettingsSection>

        {/* Account Section */}
        <SettingsSection title={t('sections.account')}>
          {/* Sign Out */}
          <SettingsRow
            icon={<LogOut className="w-5 h-5" />}
            title={t('signOut.title')}
            subtitle={t('signOut.subtitle')}
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="text-primary hover:text-accent"
              >
                {t('signOut.action')}
              </Button>
            }
          />

          {/* Delete Account */}
          <SettingsRow
            icon={<Trash2 className="w-5 h-5" />}
            title={t('deleteAccount.title')}
            subtitle={t('deleteAccount.subtitle')}
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                {t('deleteAccount.action')}
              </Button>
            }
            danger
          />
        </SettingsSection>

        {/* App Info */}
        <div className="text-center py-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary">AI Banner</p>
            <p className="text-xs text-secondary">
              Version 1.0.0 • Made with ❤️ in India
            </p>
            <p className="text-xs text-secondary">
              {t('appInfo.tagline')}
            </p>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />
    </div>
  )
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-1"
    >
      <h2 className="text-sm font-medium text-secondary uppercase tracking-wider px-4 pb-2">
        {title}
      </h2>
      <div className="glass-card divide-y divide-surface/30">
        {children}
      </div>
    </motion.div>
  )
}

function SettingsRow({
  icon,
  title,
  subtitle,
  action,
  onClick,
  clickable = false,
  danger = false,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  action: React.ReactNode
  onClick?: () => void
  clickable?: boolean
  danger?: boolean
}) {
  const Component = clickable ? motion.button : 'div'

  return (
    <Component
      onClick={onClick}
      whileTap={clickable ? { scale: 0.98 } : undefined}
      className={`flex items-center space-x-4 p-4 w-full text-left ${
        clickable ? 'hover:bg-surface/30 transition-colors' : ''
      } ${danger ? 'hover:bg-red-50 dark:hover:bg-red-900/10' : ''}`}
    >
      <div className={`flex-shrink-0 ${danger ? 'text-red-600' : 'text-secondary'}`}>
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className={`text-sm font-medium ${danger ? 'text-red-600' : 'text-primary'}`}>
          {title}
        </h3>
        <p className={`text-xs ${danger ? 'text-red-500' : 'text-secondary'}`}>
          {subtitle}
        </p>
      </div>

      <div className="flex-shrink-0">
        {action}
      </div>
    </Component>
  )
}

function getThemeIcon(theme: string) {
  switch (theme) {
    case 'light':
      return <Sun className="w-5 h-5" />
    case 'dark':
      return <Moon className="w-5 h-5" />
    case 'system':
    default:
      return <Monitor className="w-5 h-5" />
  }
}