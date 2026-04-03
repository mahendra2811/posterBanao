"use client"
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

interface DownloadQuota {
  downloads_today: number
  remaining_downloads: number
  daily_limit: number
  resets_at: string
  next_watermark: boolean
}

interface DownloadResponse {
  success: boolean
  download_id: string
  has_watermark: boolean
  remaining_downloads: number
  daily_limit: number
  resets_at: string
}

interface DownloadHistoryResponse {
  downloads: any[]
  downloads_by_date: Record<string, any[]>
  pagination: {
    page: number
    limit: number
    total: number
    total_pages: number
    has_more: boolean
  }
  stats: {
    total_downloads: number
    this_month: number
    without_watermark: number
    with_watermark: number
  }
}

export function useDownloadQuota() {
  return useQuery({
    queryKey: ['downloads', 'quota'],
    queryFn: async (): Promise<DownloadQuota> => {
      const response = await fetch('/api/downloads')
      if (!response.ok) throw new Error('Failed to fetch download quota')
      return response.json()
    },
    staleTime: 30 * 1000, // 30 seconds
    refetchInterval: 60 * 1000, // Refetch every minute
  })
}

export function useDownloadTemplate() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      templateId,
      bannerId,
      profileMode,
      settings,
    }: {
      templateId: string
      bannerId?: string
      profileMode: 'person' | 'company'
      settings?: any
    }): Promise<DownloadResponse> => {
      const response = await fetch('/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template_id: templateId,
          banner_id: bannerId,
          profile_mode: profileMode,
          settings,
        }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to download template')
      }
      return response.json()
    },
    onSuccess: (data) => {
      // Update quota cache
      queryClient.invalidateQueries({ queryKey: ['downloads', 'quota'] })
      queryClient.invalidateQueries({ queryKey: ['downloads', 'history'] })

      if (data.has_watermark) {
        toast.info('Download limit reached. Downloaded with watermark.')
      } else {
        toast.success('Template downloaded successfully!')
      }
    },
    onError: (error: any) => {
      console.error('Download error:', error)
      toast.error(error.message || 'Failed to download template')
    },
  })
}

export function useDownloadHistory(options: { page?: number; limit?: number } = {}) {
  const queryParams = new URLSearchParams()

  if (options.page) queryParams.set('page', options.page.toString())
  if (options.limit) queryParams.set('limit', options.limit.toString())

  return useQuery({
    queryKey: ['downloads', 'history', options],
    queryFn: async (): Promise<DownloadHistoryResponse> => {
      const response = await fetch(`/api/downloads/history?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch download history')
      return response.json()
    },
    staleTime: 60 * 1000, // 1 minute
  })
}

export function useInfiniteDownloadHistory(options: { limit?: number } = {}) {
  const baseParams = new URLSearchParams()
  if (options.limit) baseParams.set('limit', options.limit.toString())

  return useQuery({
    queryKey: ['downloads', 'history', 'infinite', options],
    queryFn: async () => {
      const response = await fetch(`/api/downloads/history?${baseParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch download history')
      return response.json()
    },
    staleTime: 60 * 1000,
  })
}