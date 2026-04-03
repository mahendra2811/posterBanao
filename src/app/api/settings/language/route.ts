import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

const VALID_LANGUAGES = ['en', 'hi'] as const
type Language = typeof VALID_LANGUAGES[number]

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { language } = body

    // Validate language
    if (!language || !VALID_LANGUAGES.includes(language)) {
      return NextResponse.json({ error: 'Invalid language. Must be en or hi' }, { status: 400 })
    }

    // Update user language
    const { error: updateError } = await supabase
      .from('users')
      .update({ language })
      .eq('id', user.id)

    if (updateError) {
      console.error('Error updating user language:', updateError)
      return NextResponse.json({ error: 'Failed to update language' }, { status: 500 })
    }

    // Set cookie for next-intl
    const cookieStore = await cookies()
    cookieStore.set('locale', language, {
      path: '/',
      maxAge: 365 * 24 * 60 * 60, // 1 year
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    })

    return NextResponse.json({
      success: true,
      message: 'Language updated successfully',
      language,
    })
  } catch (error) {
    console.error('Language update API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}