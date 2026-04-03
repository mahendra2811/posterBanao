import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default function SettingsPage() {
  const t = useTranslations()

  return (
    <div>
      <Header title={t('settings.title')} />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            {t('settings.title')}
          </h1>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Language toggle (Hindi/English)</li>
              <li>• Theme toggle (Dark/Light/System)</li>
              <li>• Religion selection (changeable)</li>
              <li>• Download history</li>
              <li>• Favorites management</li>
              <li>• Account deletion</li>
              <li>• About/Privacy/Terms links</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}