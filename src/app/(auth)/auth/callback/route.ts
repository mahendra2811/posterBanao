import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getPostHogClient } from '@/lib/posthog-server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()

    // Exchange the auth code for a session
    const { data: authData, error: authError } = await supabase.auth.exchangeCodeForSession(code)

    if (!authError && authData?.user) {
      const user = authData.user

      try {
        // Check if user exists in our database
        const { data: existingUser, error: fetchError } = await supabase
          .from('users')
          .select('*')
          .eq('google_id', user.id)
          .single()

        if (fetchError && fetchError.code === 'PGRST116') {
          // User doesn't exist, create new user record
          const { error: insertError } = await supabase
            .from('users')
            .insert({
              id: user.id,
              google_id: user.id,
              email: user.email,
              name: user.user_metadata?.full_name || user.email?.split('@')[0] || '',
              language: 'en',
              religion: 'all',
              primary_mode: 'person',
              theme: 'dark',
              onboarding_completed: false,
            })

          if (insertError) {
            console.error('Error creating user:', insertError)
            return NextResponse.redirect(`${origin}/login?error=database`)
          }

          // Create empty person profile
          await supabase
            .from('person_profiles')
            .insert({
              user_id: user.id,
              name: user.user_metadata?.full_name || user.email?.split('@')[0] || '',
            })

          // Create empty company profile
          await supabase
            .from('company_profiles')
            .insert({
              user_id: user.id,
            })

          // Track new user signup
          const posthog = getPostHogClient()
          posthog.capture({
            distinctId: user.id,
            event: 'user_signed_up',
            properties: {
              email: user.email,
              name: user.user_metadata?.full_name || '',
              provider: 'google',
            },
          })
          await posthog.shutdown()

          // Redirect to onboarding for new users
          return NextResponse.redirect(`${origin}/onboarding`)
        } else if (fetchError) {
          console.error('Error fetching user:', fetchError)
          return NextResponse.redirect(`${origin}/login?error=database`)
        }

        // User exists, check if onboarding is complete
        if (existingUser && !existingUser.onboarding_completed) {
          return NextResponse.redirect(`${origin}/onboarding`)
        }

        // Track existing user sign in
        const posthog = getPostHogClient()
        posthog.capture({
          distinctId: existingUser.id,
          event: 'user_signed_in',
          properties: {
            email: user.email,
            provider: 'google',
            onboarding_completed: existingUser.onboarding_completed,
          },
        })
        await posthog.shutdown()

        // Existing user with completed onboarding
        return NextResponse.redirect(`${origin}${next}`)
      } catch (error) {
        console.error('Error in auth callback:', error)
        return NextResponse.redirect(`${origin}/login?error=unknown`)
      }
    } else {
      console.error('Auth error:', authError)
      return NextResponse.redirect(`${origin}/login?error=auth`)
    }
  }

  // No code provided or other error
  return NextResponse.redirect(`${origin}/login?error=no_code`)
}