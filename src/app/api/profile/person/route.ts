import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { name, designation, phone, city, social_handle } = body

    // Validate required fields
    if (!name || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    // Validate field lengths
    if (name.length > 100) {
      return NextResponse.json({ error: 'Name is too long' }, { status: 400 })
    }
    if (designation && designation.length > 100) {
      return NextResponse.json({ error: 'Designation is too long' }, { status: 400 })
    }
    if (phone && phone.length > 20) {
      return NextResponse.json({ error: 'Phone number is too long' }, { status: 400 })
    }

    const updateData = {
      name: name.trim(),
      designation: designation?.trim() || null,
      phone: phone?.trim() || null,
      city: city?.trim() || null,
      social_handle: social_handle?.trim() || null,
    }

    // Upsert person profile
    const { data: profileData, error: profileError } = await supabase
      .from('person_profiles')
      .upsert(
        {
          user_id: user.id,
          ...updateData,
        },
        {
          onConflict: 'user_id',
          ignoreDuplicates: false,
        }
      )
      .select()
      .single()

    if (profileError) {
      console.error('Error updating person profile:', profileError)
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }

    // Also update the user's name if it changed
    const { error: userUpdateError } = await supabase
      .from('users')
      .update({ name: name.trim() })
      .eq('id', user.id)

    if (userUpdateError) {
      console.error('Error updating user name:', userUpdateError)
      // Don't fail the request, just log the error
    }

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      profile: profileData,
    })
  } catch (error) {
    console.error('Person profile API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}