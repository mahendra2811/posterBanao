import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProfileContent } from '@/components/profile/profile-content'
import { ProfileSkeleton } from '@/components/profile/profile-skeleton'

export const metadata = {
  title: 'Profile - AI Banner',
  description: 'Manage your personal and company profiles',
}

export default async function ProfilePage() {
  const supabase = await createClient()

  // Check authentication
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/?login=required')
  }

  return (
    <div className="min-h-screen bg-page">
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent />
      </Suspense>
    </div>
  )
}