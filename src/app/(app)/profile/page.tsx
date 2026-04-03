import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default function ProfilePage() {
  const t = useTranslations()

  return (
    <div>
      <Header title={t('profile.myProfile')} />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            {t('profile.myProfile')}
          </h1>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Person/Company profile tabs</li>
              <li>• Avatar + name display</li>
              <li>• All fields editable inline</li>
              <li>• Photo/Logo upload with preview</li>
              <li>• Save changes functionality</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}