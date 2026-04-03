"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import posthog from 'posthog-js'
import type { Favorite } from '@/types/template'

export function useFavorites() {
  const { user } = useAuth()
  const supabase = createClient()
  const queryClient = useQueryClient()

  // Get user's favorites
  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ['favorites', user?.id],
    queryFn: async (): Promise<Favorite[]> => {
      if (!user?.id) throw new Error('User not authenticated')

      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          template:templates(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      return (data || []) as Favorite[]
    },
    enabled: !!user?.id,
  })

  // Check if template is favorited
  const isFavorite = (templateId: string): boolean => {
    return favorites.some(fav => fav.template_id === templateId)
  }

  // Add to favorites
  const addFavorite = useMutation({
    mutationFn: async (templateId: string) => {
      if (!user?.id) throw new Error('User not authenticated')

      const { error } = await supabase
        .from('favorites')
        .insert({
          user_id: user.id,
          template_id: templateId,
        })

      if (error) throw error
    },
    onSuccess: (_, templateId) => {
      posthog.capture('template_favorited', { template_id: templateId })
      queryClient.invalidateQueries({ queryKey: ['favorites', user?.id] })
    },
  })

  // Remove from favorites
  const removeFavorite = useMutation({
    mutationFn: async (templateId: string) => {
      if (!user?.id) throw new Error('User not authenticated')

      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('template_id', templateId)

      if (error) throw error
    },
    onSuccess: (_, templateId) => {
      posthog.capture('template_unfavorited', { template_id: templateId })
      queryClient.invalidateQueries({ queryKey: ['favorites', user?.id] })
    },
  })

  // Toggle favorite
  const toggleFavorite = (templateId: string) => {
    if (isFavorite(templateId)) {
      removeFavorite.mutate(templateId)
    } else {
      addFavorite.mutate(templateId)
    }
  }

  return {
    favorites,
    isLoading,
    isFavorite,
    addFavorite: addFavorite.mutate,
    removeFavorite: removeFavorite.mutate,
    toggleFavorite,
    isUpdating: addFavorite.isPending || removeFavorite.isPending,
  }
}