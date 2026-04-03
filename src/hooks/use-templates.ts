"use client"
import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Template, TemplateFilters } from '@/types/template'
import { toast } from 'sonner'

interface TemplatesResponse {
  templates: Template[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasMore: boolean
  }
  filters: TemplateFilters
}

interface CalendarResponse {
  upcoming: Template[]
  groupedByDate: Record<string, Template[]>
  nearestEvent: Template | null
  dateRange: {
    start: string
    end: string
    days: number
  }
}

export function useTemplates(filters: TemplateFilters = {}) {
  const queryParams = new URLSearchParams()

  if (filters.category) queryParams.set('category', filters.category)
  if (filters.religion) queryParams.set('religion', filters.religion)
  if (filters.search) queryParams.set('search', filters.search)
  if (filters.event) queryParams.set('event', filters.event)
  if (filters.sortBy) queryParams.set('sort', filters.sortBy)
  if (filters.page) queryParams.set('page', filters.page.toString())
  if (filters.limit) queryParams.set('limit', filters.limit.toString())

  return useQuery({
    queryKey: ['templates', filters],
    queryFn: async (): Promise<TemplatesResponse> => {
      const response = await fetch(`/api/templates?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch templates')
      return response.json()
    },
    staleTime: 30 * 1000, // 30 seconds
    placeholderData: (previousData) => previousData,
  })
}

export function useInfiniteTemplates(filters: TemplateFilters = {}) {
  const baseParams = new URLSearchParams()

  if (filters.category) baseParams.set('category', filters.category)
  if (filters.religion) baseParams.set('religion', filters.religion)
  if (filters.search) baseParams.set('search', filters.search)
  if (filters.event) baseParams.set('event', filters.event)
  if (filters.sortBy) baseParams.set('sort', filters.sortBy)
  if (filters.limit) baseParams.set('limit', filters.limit.toString())

  return useInfiniteQuery({
    queryKey: ['templates', 'infinite', filters],
    queryFn: async ({ pageParam = 1 }): Promise<TemplatesResponse> => {
      const params = new URLSearchParams(baseParams)
      params.set('page', pageParam.toString())

      const response = await fetch(`/api/templates?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch templates')
      return response.json()
    },
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasMore ? lastPage.pagination.page + 1 : undefined
    },
    initialPageParam: 1,
    staleTime: 30 * 1000,
  })
}

export function useTemplate(slug: string) {
  return useQuery({
    queryKey: ['template', slug],
    queryFn: async () => {
      const response = await fetch(`/api/templates/${slug}`)
      if (!response.ok) {
        if (response.status === 404) throw new Error('Template not found')
        throw new Error('Failed to fetch template')
      }
      return response.json()
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error: any) => {
      if (error.message === 'Template not found') return false
      return failureCount < 3
    },
  })
}

export function useTrendingTemplates(options: { religion?: string; days?: number; limit?: number } = {}) {
  const queryParams = new URLSearchParams()

  if (options.religion) queryParams.set('religion', options.religion)
  if (options.days) queryParams.set('days', options.days.toString())
  if (options.limit) queryParams.set('limit', options.limit.toString())

  return useQuery({
    queryKey: ['templates', 'trending', options],
    queryFn: async () => {
      const response = await fetch(`/api/templates/trending?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch trending templates')
      return response.json()
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export function useCalendarTemplates(options: { religion?: string; days?: number } = {}) {
  const queryParams = new URLSearchParams()

  if (options.religion) queryParams.set('religion', options.religion)
  if (options.days) queryParams.set('days', options.days.toString())

  return useQuery({
    queryKey: ['templates', 'calendar', options],
    queryFn: async (): Promise<CalendarResponse> => {
      const response = await fetch(`/api/templates/calendar?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch calendar templates')
      return response.json()
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useViewTemplate() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ templateId, viewSource, sessionId }: {
      templateId: string
      viewSource?: string
      sessionId?: string
    }) => {
      const response = await fetch('/api/analytics/view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template_id: templateId,
          view_source: viewSource,
          session_id: sessionId,
        }),
      })
      if (!response.ok) throw new Error('Failed to record view')
      return response.json()
    },
    onSuccess: (data, variables) => {
      // Optimistically update template view count
      queryClient.setQueryData(['template', variables.templateId], (old: any) => {
        if (old?.metadata) {
          return {
            ...old,
            metadata: {
              ...old.metadata,
              view_count: old.metadata.view_count + 1,
            },
          }
        }
        return old
      })
    },
    onError: (error) => {
      console.error('View tracking error:', error)
      // Silent error - don't show toast for analytics
    },
  })
}