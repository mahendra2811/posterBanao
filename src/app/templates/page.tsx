import { Suspense } from 'react'
import { TemplateGallery } from '@/components/templates/template-gallery'
import { TemplateGallerySkeleton } from '@/components/templates/template-gallery-skeleton'

export const metadata = {
  title: 'Templates - AI Banner',
  description: 'Browse thousands of poster templates for events, festivals, business, and more',
}

interface TemplatePageProps {
  searchParams: Promise<{
    category?: string
    religion?: string
    search?: string
    event?: string
    sort?: string
    page?: string
  }>
}

export default async function TemplatesPage({ searchParams }: TemplatePageProps) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-page">
      <Suspense fallback={<TemplateGallerySkeleton />}>
        <TemplateGallery searchParams={params} />
      </Suspense>
    </div>
  )
}