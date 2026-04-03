import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default function DashboardPage() {
  const t = useTranslations()

  return (
    <div>
      <Header title={t('nav.home')} />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            {t('nav.home')}
          </h1>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Personalized greeting with user name</li>
              <li>• Upcoming events based on religion</li>
              <li>• Recently used templates</li>
              <li>• Favorite templates</li>
              <li>• Festival category rows</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}