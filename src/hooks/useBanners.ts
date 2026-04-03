"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import type { BannerDesign } from '@/types/template'

export function useBanners() {
  const supabase = createClient()

  return useQuery({
    queryKey: ['banners'],
    queryFn: async (): Promise<BannerDesign[]> => {
      const { data, error } = await supabase
        .from('banner_designs')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })

      if (error) throw error
      return data || []
    },
    staleTime: 30 * 60 * 1000, // 30 minutes
  })
}

export function useBanner(bannerId: string) {
  const supabase = createClient()

  return useQuery({
    queryKey: ['banner', bannerId],
    queryFn: async (): Promise<BannerDesign> => {
      const { data, error } = await supabase
        .from('banner_designs')
        .select('*')
        .eq('id', bannerId)
        .eq('is_active', true)
        .single()

      if (error) throw error
      return data
    },
    enabled: !!bannerId,
    staleTime: 30 * 60 * 1000, // 30 minutes
  })
}