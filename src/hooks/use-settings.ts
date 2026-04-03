"use client"
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

type Language = 'en' | 'hi'
type Theme = 'light' | 'dark' | 'system'
type Religion = 'hindu' | 'muslim' | 'sikh' | 'christian' | 'jain' | 'buddhist' | 'all'

export function useUpdateLanguage() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: async (language: Language) => {
      const response = await fetch('/api/settings/language', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update language')
      }
      return response.json()
    },
    onSuccess: (data, language) => {
      // Update profile cache with new language
      queryClient.setQueryData(['profile'], (old: any) => {
        if (old?.user) {
          return {
            ...old,
            user: {
              ...old.user,
              language,
            },
          }
        }
        return old
      })

      // Refresh the page to apply language changes
      router.refresh()
      toast.success('Language updated successfully')
    },
    onError: (error: any) => {
      console.error('Update language error:', error)
      toast.error('Failed to update language')
    },
  })
}

export function useUpdateTheme() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (theme: Theme) => {
      const response = await fetch('/api/settings/theme', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update theme')
      }
      return response.json()
    },
    onSuccess: (data, theme) => {
      // Update profile cache with new theme
      queryClient.setQueryData(['profile'], (old: any) => {
        if (old?.user) {
          return {
            ...old,
            user: {
              ...old.user,
              theme,
            },
          }
        }
        return old
      })

      // Apply theme changes immediately to document
      if (theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else if (theme === 'light') {
        document.documentElement.classList.remove('dark')
      } else {
        // System theme
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        if (prefersDark) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      }

      toast.success('Theme updated successfully')
    },
    onError: (error: any) => {
      console.error('Update theme error:', error)
      toast.error('Failed to update theme')
    },
  })
}

export function useUpdateReligion() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (religion: Religion) => {
      const response = await fetch('/api/settings/religion', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ religion }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update religion preference')
      }
      return response.json()
    },
    onSuccess: (data, religion) => {
      // Update profile cache with new religion
      queryClient.setQueryData(['profile'], (old: any) => {
        if (old?.user) {
          return {
            ...old,
            user: {
              ...old.user,
              religion,
            },
          }
        }
        return old
      })

      // Invalidate template queries to refresh religion-based filtering
      queryClient.invalidateQueries({ queryKey: ['templates'] })
      queryClient.invalidateQueries({ queryKey: ['templates', 'calendar'] })
      queryClient.invalidateQueries({ queryKey: ['templates', 'trending'] })

      toast.success('Religion preference updated successfully')
    },
    onError: (error: any) => {
      console.error('Update religion error:', error)
      toast.error('Failed to update religion preference')
    },
  })
}

export function useDeleteAccount() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/settings/account', {
        method: 'DELETE',
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete account')
      }
      return response.json()
    },
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear()

      // Redirect to landing page
      router.push('/')

      toast.success('Account deleted successfully')
    },
    onError: (error: any) => {
      console.error('Delete account error:', error)
      toast.error('Failed to delete account')
    },
  })
}