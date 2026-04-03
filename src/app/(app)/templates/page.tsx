import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default function TemplatesPage() {
  const t = useTranslations()

  return (
    <div>
      <Header title={t('nav.templates')} />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            {t('nav.templates')}
          </h1>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Search and filter functionality</li>
              <li>• Religion-based template filtering</li>
              <li>• Category chips</li>
              <li>• Template grid with favorites</li>
              <li>• Template preview and navigation to editor</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}