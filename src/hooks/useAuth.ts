"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useUserStore } from '@/stores/user-store'
import { useEffect } from 'react'
import posthog from 'posthog-js'
import type { User } from '@supabase/supabase-js'

export function useAuth() {
  const supabase = createClient()
  const { user, setUser, setIsLoading, isAuthenticated, isLoading } = useUserStore()
  const queryClient = useQueryClient()

  // Listen to auth state changes
  useEffect(() => {
    setIsLoading(true)

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        console.error('Error getting session:', error)
        setUser(null)
      } else if (session?.user) {
        // Fetch user profile from our database
        fetchUserProfile(session.user.id)
      } else {
        setUser(null)
      }
      setIsLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        await fetchUserProfile(session.user.id)
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
        queryClient.clear()
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, setUser, setIsLoading, queryClient])

  const fetchUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          person_profiles (*),
          company_profiles (*)
        `)
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        setUser(null)
      } else if (data) {
        setUser(data as any) // Type assertion for database compatibility
        // Identify user in PostHog
        posthog.identify(data.id, {
          email: data.email,
          name: data.name,
          language: data.language,
          religion: data.religion,
          primary_mode: data.primary_mode,
        })
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
      setUser(null)
    }
  }

  const signInWithGoogle = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    },
    onError: (error) => {
      console.error('Sign in error:', error)
    },
  })

  const signOut = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    onSuccess: () => {
      posthog.capture('user_signed_out')
      posthog.reset()
      setUser(null)
      queryClient.clear()
    },
    onError: (error) => {
      console.error('Sign out error:', error)
    },
  })

  return {
    user,
    isLoading,
    isAuthenticated,
    signInWithGoogle: signInWithGoogle.mutate,
    isSigningIn: signInWithGoogle.isPending,
    signOut: signOut.mutate,
    isSigningOut: signOut.isPending,
    refetchUser: () => user ? fetchUserProfile(user.id) : null,
  }
}