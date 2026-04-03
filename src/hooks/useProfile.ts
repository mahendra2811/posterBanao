"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import posthog from 'posthog-js'
import type { UpdatePersonProfileData, UpdateCompanyProfileData } from '@/types/user'

export function useProfile() {
  const { user } = useAuth()
  const supabase = createClient()
  const queryClient = useQueryClient()

  // Query for user profile with person and company profiles
  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated')

      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          person_profiles (*),
          company_profiles (*)
        `)
        .eq('id', user.id)
        .single()

      if (error) throw error
      return data
    },
    enabled: !!user?.id,
  })

  // Update person profile
  const updatePerson = useMutation({
    mutationFn: async (data: UpdatePersonProfileData) => {
      if (!user?.id) throw new Error('User not authenticated')

      const { error } = await supabase
        .from('person_profiles')
        .update(data)
        .eq('user_id', user.id)

      if (error) throw error
    },
    onSuccess: (_, data) => {
      posthog.capture('profile_updated', {
        profile_type: 'person',
        fields_updated: Object.keys(data),
      })
      queryClient.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })

  // Update company profile
  const updateCompany = useMutation({
    mutationFn: async (data: UpdateCompanyProfileData) => {
      if (!user?.id) throw new Error('User not authenticated')

      const { error } = await supabase
        .from('company_profiles')
        .update(data)
        .eq('user_id', user.id)

      if (error) throw error
    },
    onSuccess: (_, data) => {
      posthog.capture('profile_updated', {
        profile_type: 'company',
        fields_updated: Object.keys(data),
      })
      queryClient.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })

  // Upload photo
  const uploadPhoto = useMutation({
    mutationFn: async (file: File) => {
      if (!user?.id) throw new Error('User not authenticated')

      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}/photo.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('avatars').getPublicUrl(fileName)

      // Update person profile with new photo URL
      const { error: updateError } = await supabase
        .from('person_profiles')
        .update({ photo_url: data.publicUrl })
        .eq('user_id', user.id)

      if (updateError) throw updateError

      return data.publicUrl
    },
    onSuccess: (_, file) => {
      posthog.capture('profile_photo_uploaded', {
        file_size_kb: Math.round(file.size / 1024),
        file_type: file.type,
      })
      queryClient.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })

  // Upload logo
  const uploadLogo = useMutation({
    mutationFn: async (file: File) => {
      if (!user?.id) throw new Error('User not authenticated')

      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}/logo.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('logos')
        .upload(fileName, file, { upsert: true })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('logos').getPublicUrl(fileName)

      // Update company profile with new logo URL
      const { error: updateError } = await supabase
        .from('company_profiles')
        .update({ logo_url: data.publicUrl })
        .eq('user_id', user.id)

      if (updateError) throw updateError

      return data.publicUrl
    },
    onSuccess: (_, file) => {
      posthog.capture('profile_logo_uploaded', {
        file_size_kb: Math.round(file.size / 1024),
        file_type: file.type,
      })
      queryClient.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })

  return {
    profile,
    isLoading,
    personProfile: Array.isArray(profile?.person_profiles) ? profile?.person_profiles[0] || null : profile?.person_profiles || null,
    companyProfile: Array.isArray(profile?.company_profiles) ? profile?.company_profiles[0] || null : profile?.company_profiles || null,
    updatePerson: updatePerson.mutate,
    isUpdatingPerson: updatePerson.isPending,
    updateCompany: updateCompany.mutate,
    isUpdatingCompany: updateCompany.isPending,
    uploadPhoto: uploadPhoto.mutate,
    isUploadingPhoto: uploadPhoto.isPending,
    uploadLogo: uploadLogo.mutate,
    isUploadingLogo: uploadLogo.isPending,
  }
}