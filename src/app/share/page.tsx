import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { ShareContent } from '@/components/share/share-content'
import { ShareSkeleton } from '@/components/share/share-skeleton'

export const metadata = {
  title: 'Share Your Poster - AI Banner',
  description: 'Share your created poster on social media',
}

interface SharePageProps {
  searchParams: Promise<{
    template?: string
    download?: string
  }>
}

export default async function SharePage({ searchParams }: SharePageProps) {
  const params = await searchParams

  // Redirect if no template specified
  if (!params.template) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-page">
      <Suspense fallback={<ShareSkeleton />}>
        <ShareContent
          templateSlug={params.template}
          downloadId={params.download}
        />
      </Suspense>
    </div>
  )
}