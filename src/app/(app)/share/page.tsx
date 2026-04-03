import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default function SharePage() {
  const t = useTranslations()

  return (
    <div>
      <Header title={t('share.shareWithWorld')} />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            {t('share.posterReady')}
          </h1>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Poster preview</li>
              <li>• Download success confirmation</li>
              <li>• 2x2 share grid (WhatsApp, Instagram, Facebook, Copy)</li>
              <li>• Direct image sharing</li>
              <li>• "Create another poster" CTA</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}