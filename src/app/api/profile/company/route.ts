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
    const { company_name, phone, city } = body

    // Validate field lengths
    if (company_name && company_name.length > 150) {
      return NextResponse.json({ error: 'Company name is too long' }, { status: 400 })
    }
    if (phone && phone.length > 20) {
      return NextResponse.json({ error: 'Phone number is too long' }, { status: 400 })
    }
    if (city && city.length > 100) {
      return NextResponse.json({ error: 'City is too long' }, { status: 400 })
    }

    const updateData = {
      company_name: company_name?.trim() || null,
      phone: phone?.trim() || null,
      city: city?.trim() || null,
    }

    // Upsert company profile
    const { data: profileData, error: profileError } = await supabase
      .from('company_profiles')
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
      console.error('Error updating company profile:', profileError)
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Company profile updated successfully',
      profile: profileData,
    })
  } catch (error) {
    console.error('Company profile API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}