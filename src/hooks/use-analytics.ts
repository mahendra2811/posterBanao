"use client"
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

type SharePlatform = 'whatsapp' | 'instagram' | 'facebook' | 'copy' | 'save' | 'other'

interface ShareAnalyticsResponse {
  total_shares: number
  period_days: number
  platform_breakdown: Record<string, number>
  daily_breakdown: Record<string, number>
  shares: any[]
}

export function useTrackShare() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      templateId,
      downloadId,
      platform,
      shareContent,
    }: {
      templateId: string
      downloadId?: string
      platform: SharePlatform
      shareContent?: any
    }) => {
      const response = await fetch('/api/analytics/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template_id: templateId,
          download_id: downloadId,
          platform,
          share_content: shareContent,
        }),
      })
      if (!response.ok) throw new Error('Failed to track share')
      return response.json()
    },
    onSuccess: (data, variables) => {
      // Invalidate share analytics
      queryClient.invalidateQueries({ queryKey: ['analytics', 'shares'] })

      // Optionally update template share count optimistically
      queryClient.setQueryData(['template', variables.templateId], (old: any) => {
        if (old?.metadata) {
          return {
            ...old,
            metadata: {
              ...old.metadata,
              share_count: (old.metadata.share_count || 0) + 1,
            },
          }
        }
        return old
      })
    },
    onError: (error) => {
      console.error('Share tracking error:', error)
      // Silent error - don't show toast for analytics
    },
  })
}

export function useShareAnalytics(options: { templateId?: string; days?: number } = {}) {
  const queryParams = new URLSearchParams()

  if (options.templateId) queryParams.set('template_id', options.templateId)
  if (options.days) queryParams.set('days', options.days.toString())

  return useQuery({
    queryKey: ['analytics', 'shares', options],
    queryFn: async (): Promise<ShareAnalyticsResponse> => {
      const response = await fetch(`/api/analytics/share?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch share analytics')
      return response.json()
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: true, // Enable even for unauthenticated users (will fail gracefully)
  })
}

// Helper hook for quick sharing actions
export function useQuickShare() {
  const trackShare = useTrackShare()

  const shareToWhatsApp = async (templateId: string, downloadId?: string) => {
    try {
      // Track the share
      await trackShare.mutateAsync({
        templateId,
        downloadId,
        platform: 'whatsapp',
      })

      // Open WhatsApp
      const shareUrl = `https://wa.me/?text=${encodeURIComponent('Check out this poster I created!')}`
      window.open(shareUrl, '_blank')
    } catch (error) {
      console.error('WhatsApp share error:', error)
    }
  }

  const shareToInstagram = async (templateId: string, downloadId?: string) => {
    try {
      await trackShare.mutateAsync({
        templateId,
        downloadId,
        platform: 'instagram',
      })

      toast.success('Save the image and post it on Instagram!')
    } catch (error) {
      console.error('Instagram share error:', error)
    }
  }

  const shareToFacebook = async (templateId: string, downloadId?: string) => {
    try {
      await trackShare.mutateAsync({
        templateId,
        downloadId,
        platform: 'facebook',
      })

      const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`
      window.open(shareUrl, '_blank', 'width=600,height=400')
    } catch (error) {
      console.error('Facebook share error:', error)
    }
  }

  const copyImageLink = async (templateId: string, downloadId?: string) => {
    try {
      await trackShare.mutateAsync({
        templateId,
        downloadId,
        platform: 'copy',
      })

      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    } catch (error) {
      console.error('Copy link error:', error)
      toast.error('Failed to copy link')
    }
  }

  const saveImage = async (templateId: string, downloadId?: string, imageBlob?: Blob) => {
    try {
      await trackShare.mutateAsync({
        templateId,
        downloadId,
        platform: 'save',
      })

      if (imageBlob) {
        const url = URL.createObjectURL(imageBlob)
        const a = document.createElement('a')
        a.href = url
        a.download = `poster-${templateId}.jpg`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }

      toast.success('Image saved to device!')
    } catch (error) {
      console.error('Save image error:', error)
      toast.error('Failed to save image')
    }
  }

  return {
    shareToWhatsApp,
    shareToInstagram,
    shareToFacebook,
    copyImageLink,
    saveImage,
    isTracking: trackShare.isPending,
  }
}