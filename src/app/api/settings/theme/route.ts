import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const VALID_THEMES = ['dark', 'light', 'system'] as const
type Theme = typeof VALID_THEMES[number]

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { theme } = body

    // Validate theme
    if (!theme || !VALID_THEMES.includes(theme)) {
      return NextResponse.json({
        error: `Invalid theme. Must be one of: ${VALID_THEMES.join(', ')}`
      }, { status: 400 })
    }

    // Update user theme
    const { error: updateError } = await supabase
      .from('users')
      .update({ theme })
      .eq('id', user.id)

    if (updateError) {
      console.error('Error updating user theme:', updateError)
      return NextResponse.json({ error: 'Failed to update theme' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Theme updated successfully',
      theme,
    })
  } catch (error) {
    console.error('Theme update API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}