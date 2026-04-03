import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const VALID_RELIGIONS = ['hindu', 'muslim', 'sikh', 'christian', 'jain', 'buddhist', 'all'] as const
type Religion = typeof VALID_RELIGIONS[number]

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { religion } = body

    // Validate religion
    if (!religion || !VALID_RELIGIONS.includes(religion)) {
      return NextResponse.json({
        error: `Invalid religion. Must be one of: ${VALID_RELIGIONS.join(', ')}`
      }, { status: 400 })
    }

    // Update user religion
    const { error: updateError } = await supabase
      .from('users')
      .update({ religion })
      .eq('id', user.id)

    if (updateError) {
      console.error('Error updating user religion:', updateError)
      return NextResponse.json({ error: 'Failed to update religion' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Religion preference updated successfully',
      religion,
    })
  } catch (error) {
    console.error('Religion update API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}