"use client"
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Template } from '@/types/template'
import { toast } from 'sonner'

interface FavoritesResponse {
  templates: (Template & { favorited_at: string; favorite_id: string })[]
  pagination: {
    page: number
    limit: number
    total: number
    total_pages: number
    has_more: boolean
  }
}

interface FavoriteStatusResponse {
  is_favorited: boolean
  favorited_at: string | null
  favorite_id: string | null
}

export function useFavorites(options: { page?: number; limit?: number } = {}) {
  const queryParams = new URLSearchParams()

  if (options.page) queryParams.set('page', options.page.toString())
  if (options.limit) queryParams.set('limit', options.limit.toString())

  return useQuery({
    queryKey: ['favorites', options],
    queryFn: async (): Promise<FavoritesResponse> => {
      const response = await fetch(`/api/favorites?${queryParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch favorites')
      return response.json()
    },
    staleTime: 60 * 1000, // 1 minute
  })
}

export function useFavoriteStatus(templateId: string) {
  return useQuery({
    queryKey: ['favorites', 'status', templateId],
    queryFn: async (): Promise<FavoriteStatusResponse> => {
      const response = await fetch(`/api/favorites/${templateId}`)
      if (!response.ok) throw new Error('Failed to check favorite status')
      return response.json()
    },
    staleTime: 30 * 1000, // 30 seconds
    enabled: !!templateId,
  })
}

export function useAddFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (templateId: string) => {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ template_id: templateId }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to add to favorites')
      }
      return response.json()
    },
    onSuccess: (data, templateId) => {
      // Invalidate favorites list
      queryClient.invalidateQueries({ queryKey: ['favorites'] })

      // Update favorite status for this template
      queryClient.setQueryData(['favorites', 'status', templateId], {
        is_favorited: true,
        favorited_at: new Date().toISOString(),
        favorite_id: data.favorite_id,
      })

      toast.success('Added to favorites')
    },
    onError: (error: any) => {
      console.error('Add favorite error:', error)
      if (error.message?.includes('already in favorites')) {
        toast.info('Template is already in favorites')
      } else {
        toast.error('Failed to add to favorites')
      }
    },
  })
}

export function useRemoveFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (templateId: string) => {
      const response = await fetch(`/api/favorites/${templateId}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to remove from favorites')
      }
      return response.json()
    },
    onSuccess: (data, templateId) => {
      // Invalidate favorites list
      queryClient.invalidateQueries({ queryKey: ['favorites'] })

      // Update favorite status for this template
      queryClient.setQueryData(['favorites', 'status', templateId], {
        is_favorited: false,
        favorited_at: null,
        favorite_id: null,
      })

      // Remove from any cached favorites lists
      queryClient.setQueryData(['favorites'], (old: any) => {
        if (old?.templates) {
          return {
            ...old,
            templates: old.templates.filter((t: any) => t.id !== templateId),
          }
        }
        return old
      })

      toast.success('Removed from favorites')
    },
    onError: (error: any) => {
      console.error('Remove favorite error:', error)
      if (error.message?.includes('not in favorites')) {
        toast.info('Template was not in favorites')
      } else {
        toast.error('Failed to remove from favorites')
      }
    },
  })
}

export function useToggleFavorite() {
  const addFavorite = useAddFavorite()
  const removeFavorite = useRemoveFavorite()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ templateId, isCurrentlyFavorited }: {
      templateId: string
      isCurrentlyFavorited: boolean
    }) => {
      if (isCurrentlyFavorited) {
        return removeFavorite.mutateAsync(templateId)
      } else {
        return addFavorite.mutateAsync(templateId)
      }
    },
    onSuccess: (data, { templateId, isCurrentlyFavorited }) => {
      // Optimistically update the favorite status
      queryClient.setQueryData(['favorites', 'status', templateId], {
        is_favorited: !isCurrentlyFavorited,
        favorited_at: isCurrentlyFavorited ? null : new Date().toISOString(),
        favorite_id: isCurrentlyFavorited ? null : data.favorite_id,
      })
    },
  })
}