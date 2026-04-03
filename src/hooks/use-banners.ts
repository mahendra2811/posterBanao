"use client"
import { useQuery } from '@tanstack/react-query'

interface BannerDesign {
  id: string
  name: string
  description: string
  preview_url: string
  template_data: any // Fabric.js JSON for banner section
  height_percentage: number // 10-40%
  supports_modes: string[] // ['person', 'company'] or ['both']
  style_tags: string[] // ['modern', 'formal', 'elegant']
  color_adaptable: boolean // Can auto-match colors
  sort_order: number
}

interface BannersResponse {
  banners: BannerDesign[]
  total: number
  categories: {
    modern: BannerDesign[]
    formal: BannerDesign[]
    elegant: BannerDesign[]
    creative: BannerDesign[]
  }
}

export function useBanners() {
  return useQuery({
    queryKey: ['banners'],
    queryFn: async (): Promise<BannersResponse> => {
      const response = await fetch('/api/banners')
      if (!response.ok) throw new Error('Failed to fetch banner designs')
      return response.json()
    },
    staleTime: 10 * 60 * 1000, // 10 minutes - banners change rarely
    gcTime: 30 * 60 * 1000, // 30 minutes
  })
}

export function useBannersByCategory(category?: string) {
  const { data: bannersData, ...rest } = useBanners()

  const banners = bannersData ? (
    category && bannersData.categories[category as keyof typeof bannersData.categories]
      ? bannersData.categories[category as keyof typeof bannersData.categories]
      : bannersData.banners
  ) : []

  return {
    banners,
    ...rest,
  }
}

export function useBannersByMode(profileMode: 'person' | 'company') {
  const { data: bannersData, ...rest } = useBanners()

  const banners = bannersData?.banners.filter(banner =>
    banner.supports_modes.includes(profileMode) ||
    banner.supports_modes.includes('both')
  ) || []

  return {
    banners,
    ...rest,
  }
}

export function useBannerById(bannerId?: string) {
  const { data: bannersData, ...rest } = useBanners()

  const banner = bannersData?.banners.find(b => b.id === bannerId) || null

  return {
    banner,
    ...rest,
  }
}