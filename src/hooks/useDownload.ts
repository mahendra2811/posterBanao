"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import { FREE_DAILY_LIMIT } from '@/lib/constants'
import posthog from 'posthog-js'
import type { DownloadRecord } from '@/types/template'

export function useDownload() {
  const { user } = useAuth()
  const supabase = createClient()
  const queryClient = useQueryClient()

  // Get today's download count
  const { data: downloadCount = 0 } = useQuery({
    queryKey: ['download-count', user?.id],
    queryFn: async (): Promise<number> => {
      if (!user?.id) return 0

      const today = new Date().toISOString().split('T')[0]

      const { count, error } = await supabase
        .from('downloads')
        .select('id', { count: 'exact' })
        .eq('user_id', user.id)
        .gte('created_at', today)

      if (error) throw error
      return count || 0
    },
    enabled: !!user?.id,
  })

  // Get download history
  const { data: downloadHistory = [], isLoading: isLoadingHistory } = useQuery({
    queryKey: ['download-history', user?.id],
    queryFn: async (): Promise<DownloadRecord[]> => {
      if (!user?.id) throw new Error('User not authenticated')

      const { data, error } = await supabase
        .from('downloads')
        .select(`
          *,
          template:templates(*),
          banner:banner_designs(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      return (data || []) as DownloadRecord[]
    },
    enabled: !!user?.id,
  })

  // Check if user can download
  const canDownload = downloadCount < FREE_DAILY_LIMIT
  const remaining = Math.max(0, FREE_DAILY_LIMIT - downloadCount)

  // Track download
  const trackDownload = useMutation({
    mutationFn: async ({
      templateId,
      bannerId,
      profileMode,
      hadWatermark = false,
    }: {
      templateId: string
      bannerId?: string
      profileMode: 'person' | 'company'
      hadWatermark?: boolean
    }) => {
      if (!user?.id) throw new Error('User not authenticated')

      // Insert download record
      const { error: downloadError } = await supabase
        .from('downloads')
        .insert({
          user_id: user.id,
          template_id: templateId,
          banner_id: bannerId || null,
          profile_mode: profileMode,
          had_watermark: hadWatermark,
        })

      if (downloadError) throw downloadError

      // TODO: Update template download count
      // Will be implemented in Prompt 2/3

      // Update user's daily download count and last download date
      const { error: userError } = await supabase
        .from('users')
        .update({
          daily_downloads: downloadCount + 1,
          last_download_date: new Date().toISOString().split('T')[0],
        })
        .eq('id', user.id)

      if (userError) {
        console.warn('Failed to update user download stats:', userError)
      }
    },
    onSuccess: (_, variables) => {
      posthog.capture('template_downloaded', {
        template_id: variables.templateId,
        banner_id: variables.bannerId,
        profile_mode: variables.profileMode,
        had_watermark: variables.hadWatermark ?? false,
        download_count: downloadCount + 1,
        downloads_remaining: Math.max(0, FREE_DAILY_LIMIT - downloadCount - 1),
      })
      queryClient.invalidateQueries({ queryKey: ['download-count', user?.id] })
      queryClient.invalidateQueries({ queryKey: ['download-history', user?.id] })
    },
  })

  return {
    downloadCount,
    downloadHistory,
    isLoadingHistory,
    canDownload,
    remaining,
    trackDownload: trackDownload.mutate,
    isTracking: trackDownload.isPending,
  }
}