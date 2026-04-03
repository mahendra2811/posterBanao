import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { TemplateCategory, TemplateFilters } from '@/types/template'

interface TemplateState {
  // Gallery state
  activeCategory: TemplateCategory | 'all'
  setActiveCategory: (category: TemplateCategory | 'all') => void

  searchQuery: string
  setSearchQuery: (query: string) => void

  filters: TemplateFilters
  setFilters: (filters: TemplateFilters) => void
  clearFilters: () => void

  // View mode
  viewMode: 'grid' | 'list'
  setViewMode: (mode: 'grid' | 'list') => void

  // Selected template for editor
  selectedTemplateSlug: string | null
  setSelectedTemplateSlug: (slug: string | null) => void

  // Recently used
  recentlyUsedSlugs: string[]
  addToRecentlyUsed: (slug: string) => void

  // UI state
  isSearchFocused: boolean
  setIsSearchFocused: (focused: boolean) => void
}

const DEFAULT_FILTERS: TemplateFilters = {
  category: undefined,
  religion: undefined,
  search: undefined,
  tags: [],
}

export const useTemplateStore = create<TemplateState>()(
  devtools((set, get) => ({
    // Gallery state
    activeCategory: 'all',
    setActiveCategory: (activeCategory) => set({ activeCategory }),

    searchQuery: '',
    setSearchQuery: (searchQuery) => set({ searchQuery }),

    filters: DEFAULT_FILTERS,
    setFilters: (filters) => set({ filters }),
    clearFilters: () => set({
      filters: DEFAULT_FILTERS,
      searchQuery: '',
      activeCategory: 'all',
    }),

    // View mode
    viewMode: 'grid',
    setViewMode: (viewMode) => set({ viewMode }),

    // Selected template
    selectedTemplateSlug: null,
    setSelectedTemplateSlug: (selectedTemplateSlug) => set({ selectedTemplateSlug }),

    // Recently used
    recentlyUsedSlugs: [],
    addToRecentlyUsed: (slug) => {
      const { recentlyUsedSlugs } = get()
      const newSlugs = [slug, ...recentlyUsedSlugs.filter(s => s !== slug)].slice(0, 10)
      set({ recentlyUsedSlugs: newSlugs })
    },

    // UI state
    isSearchFocused: false,
    setIsSearchFocused: (isSearchFocused) => set({ isSearchFocused }),
  }), {
    name: 'template-store',
  })
)