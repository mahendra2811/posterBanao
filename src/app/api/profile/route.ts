import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Query user with profiles
    const { data, error } = await supabase
      .from('users')
      .select(`
        *,
        person_profiles (*),
        company_profiles (*)
      `)
      .eq('id', user.id)
      .single()

    if (error) {
      console.error('Error fetching user profile:', error)
      return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Return structured data
    return NextResponse.json({
      user: data,
      personProfile: Array.isArray(data.person_profiles) ? data.person_profiles[0] || null : data.person_profiles,
      companyProfile: Array.isArray(data.company_profiles) ? data.company_profiles[0] || null : data.company_profiles,
    })
  } catch (error) {
    console.error('Profile API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}