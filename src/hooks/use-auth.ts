"use client"
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import { UserProfile } from '@/types/user'
import { toast } from 'sonner'

export function useAuth() {
  const supabase = createClient()
  const queryClient = useQueryClient()

  const { data: user, isLoading: isAuthLoading } = useQuery({
    queryKey: ['auth', 'user'],
    queryFn: async (): Promise<User | null> => {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      return user
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  const signInMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
      return data
    },
    onError: (error) => {
      console.error('Sign in error:', error)
      toast.error('Failed to sign in')
    },
  })

  const signOutMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear()
      toast.success('Signed out successfully')
    },
    onError: (error) => {
      console.error('Sign out error:', error)
      toast.error('Failed to sign out')
    },
  })

  return {
    user,
    isAuthenticated: !!user,
    isLoading: isAuthLoading,
    signIn: signInMutation.mutate,
    signOut: signOutMutation.mutate,
    isSigningIn: signInMutation.isPending,
    isSigningOut: signOutMutation.isPending,
  }
}

export function useProfile() {
  const queryClient = useQueryClient()

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: async (): Promise<UserProfile> => {
      const response = await fetch('/api/profile')
      if (!response.ok) throw new Error('Failed to fetch profile')
      const data = await response.json()
      return data
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  })

  const updatePersonMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/profile/person', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to update person profile')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Profile updated successfully')
    },
    onError: (error) => {
      console.error('Update person profile error:', error)
      toast.error('Failed to update profile')
    },
  })

  const updateCompanyMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/profile/company', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to update company profile')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Company profile updated successfully')
    },
    onError: (error) => {
      console.error('Update company profile error:', error)
      toast.error('Failed to update company profile')
    },
  })

  const uploadPhotoMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append('photo', file)
      const response = await fetch('/api/profile/photo', {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) throw new Error('Failed to upload photo')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Photo uploaded successfully')
    },
    onError: (error) => {
      console.error('Upload photo error:', error)
      toast.error('Failed to upload photo')
    },
  })

  const uploadLogoMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append('logo', file)
      const response = await fetch('/api/profile/logo', {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) throw new Error('Failed to upload logo')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Logo uploaded successfully')
    },
    onError: (error) => {
      console.error('Upload logo error:', error)
      toast.error('Failed to upload logo')
    },
  })

  const deletePhotoMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/profile/photo', {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete photo')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Photo removed successfully')
    },
    onError: (error) => {
      console.error('Delete photo error:', error)
      toast.error('Failed to remove photo')
    },
  })

  const deleteLogoMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/profile/logo', {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete logo')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Logo removed successfully')
    },
    onError: (error) => {
      console.error('Delete logo error:', error)
      toast.error('Failed to remove logo')
    },
  })

  return {
    profile,
    isLoading,
    updatePerson: updatePersonMutation.mutate,
    updateCompany: updateCompanyMutation.mutate,
    uploadPhoto: uploadPhotoMutation.mutate,
    uploadLogo: uploadLogoMutation.mutate,
    deletePhoto: deletePhotoMutation.mutate,
    deleteLogo: deleteLogoMutation.mutate,
    isUpdatingPerson: updatePersonMutation.isPending,
    isUpdatingCompany: updateCompanyMutation.isPending,
    isUploadingPhoto: uploadPhotoMutation.isPending,
    isUploadingLogo: uploadLogoMutation.isPending,
    isDeletingPhoto: deletePhotoMutation.isPending,
    isDeletingLogo: deleteLogoMutation.isPending,
  }
}