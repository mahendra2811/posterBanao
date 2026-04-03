import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SettingsContent } from '@/components/settings/settings-content'
import { SettingsSkeleton } from '@/components/settings/settings-skeleton'

export const metadata = {
  title: 'Settings - AI Banner',
  description: 'Manage your app preferences and account settings',
}

export default async function SettingsPage() {
  const supabase = await createClient()

  // Check authentication
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/?login=required')
  }

  return (
    <div className="min-h-screen bg-page">
      <Suspense fallback={<SettingsSkeleton />}>
        <SettingsContent />
      </Suspense>
    </div>
  )
}