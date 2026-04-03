"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import type { TemplateMetadata, TemplateSearchParams } from '@/types/template'

export function useTemplates(params: TemplateSearchParams = {}) {
  const supabase = createClient()
  const { user } = useAuth()

  const {
    category,
    religion,
    search,
    page = 1,
    limit = 20,
    sortBy = 'created_at',
    sortOrder = 'desc',
  } = params

  return useQuery({
    queryKey: ['templates', { category, religion, search, page, limit, sortBy, sortOrder }],
    queryFn: async (): Promise<{ data: TemplateMetadata[]; count: number }> => {
      let query = supabase
        .from('templates')
        .select('*', { count: 'exact' })
        .eq('is_active', true)

      // Apply filters
      if (category) {
        query = query.eq('category', category)
      }

      if (religion && religion !== 'all') {
        query = query.or(`religion.eq.${religion},religion.eq.universal`)
      } else if (user?.religion && user.religion !== 'all') {
        query = query.or(`religion.eq.${user.religion},religion.eq.universal`)
      }

      if (search) {
        query = query.or(
          `title_hi.ilike.%${search}%,title_en.ilike.%${search}%,event.ilike.%${search}%,tags.cs.{${search}}`
        )
      }

      // Apply sorting
      query = query.order(sortBy, { ascending: sortOrder === 'asc' })

      // Apply pagination
      const from = (page - 1) * limit
      const to = from + limit - 1
      query = query.range(from, to)

      const { data, error, count } = await query

      if (error) throw error

      return {
        data: (data || []) as TemplateMetadata[],
        count: count || 0,
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useTemplate(slug: string) {
  const supabase = createClient()

  return useQuery({
    queryKey: ['template', slug],
    queryFn: async (): Promise<TemplateMetadata> => {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .single()

      if (error) throw error
      return data as TemplateMetadata
    },
    enabled: !!slug,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useUpcomingEvents() {
  const supabase = createClient()
  const { user } = useAuth()

  return useQuery({
    queryKey: ['upcoming-events', user?.religion],
    queryFn: async (): Promise<TemplateMetadata[]> => {
      let query = supabase
        .from('templates')
        .select('*')
        .eq('is_active', true)
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date', { ascending: true })
        .limit(10)

      if (user?.religion && user.religion !== 'all') {
        query = query.or(`religion.eq.${user.religion},religion.eq.universal`)
      }

      const { data, error } = await query

      if (error) throw error
      return (data || []) as TemplateMetadata[]
    },
    enabled: !!user,
    staleTime: 30 * 60 * 1000, // 30 minutes
  })
}

export function useTrendingTemplates() {
  const supabase = createClient()

  return useQuery({
    queryKey: ['trending-templates'],
    queryFn: async (): Promise<TemplateMetadata[]> => {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('is_active', true)
        .order('download_count', { ascending: false })
        .limit(10)

      if (error) throw error
      return (data || []) as TemplateMetadata[]
    },
    staleTime: 15 * 60 * 1000, // 15 minutes
  })
}