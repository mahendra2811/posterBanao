import { useTranslations } from 'next-intl'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/common/glass-card'

export default async function EditorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const t = useTranslations()
  const { slug } = await params

  return (
    <div>
      <Header
        title={t('nav.create')}
        showBack={true}
      />

      <div className="p-4">
        <GlassCard className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">
            Poster Editor
          </h1>
          <p className="text-muted-foreground mb-4">
            Template: {slug}
          </p>
          <p className="text-muted-foreground">
            Coming in Prompt 2/3
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p>This will include:</p>
            <ul className="space-y-2">
              <li>• Live Fabric.js canvas preview (60% height)</li>
              <li>• Person/Company profile toggle</li>
              <li>• Editable text fields (name, designation, greeting)</li>
              <li>• Photo upload and positioning</li>
              <li>• Banner design selector (30 options)</li>
              <li>• Color theme picker (8 themes + auto)</li>
              <li>• Download and share buttons</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}