import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File size must be under 5MB' }, { status: 400 })
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Use JPEG, PNG, WebP, or SVG' }, { status: 400 })
    }

    // Create unique filename
    const timestamp = Date.now()
    const fileExtension = file.name.split('.').pop() || 'png'
    const fileName = `logos/${user.id}/${timestamp}.${fileExtension}`

    // Check if user has existing logo to delete
    const { data: existingProfile } = await supabase
      .from('company_profiles')
      .select('logo_url')
      .eq('user_id', user.id)
      .single()

    // Upload new logo
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('user-uploads')
      .upload(fileName, file, {
        upsert: true,
        contentType: file.type,
      })

    if (uploadError) {
      console.error('Error uploading logo:', uploadError)
      return NextResponse.json({ error: 'Failed to upload logo' }, { status: 500 })
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('user-uploads')
      .getPublicUrl(fileName)

    // Update company profile with new logo URL
    const { error: updateError } = await supabase
      .from('company_profiles')
      .update({ logo_url: urlData.publicUrl })
      .eq('user_id', user.id)

    if (updateError) {
      console.error('Error updating profile with logo URL:', updateError)

      // Try to delete the uploaded file if profile update failed
      await supabase.storage
        .from('user-uploads')
        .remove([fileName])

      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }

    // Delete old logo if it exists and is different
    if (existingProfile?.logo_url && existingProfile.logo_url !== urlData.publicUrl) {
      try {
        // Extract file path from URL
        const oldPath = existingProfile.logo_url.split('/user-uploads/')[1]
        if (oldPath) {
          await supabase.storage
            .from('user-uploads')
            .remove([oldPath])
        }
      } catch (error) {
        console.error('Error deleting old logo:', error)
        // Don't fail the request if old logo deletion fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Logo uploaded successfully',
      logo_url: urlData.publicUrl,
    })
  } catch (error) {
    console.error('Logo upload API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Get current logo URL
    const { data: profile, error: profileError } = await supabase
      .from('company_profiles')
      .select('logo_url')
      .eq('user_id', user.id)
      .single()

    if (profileError) {
      return NextResponse.json({ error: 'Failed to get current logo' }, { status: 500 })
    }

    // Remove logo URL from profile
    const { error: updateError } = await supabase
      .from('company_profiles')
      .update({ logo_url: null })
      .eq('user_id', user.id)

    if (updateError) {
      console.error('Error removing logo from profile:', updateError)
      return NextResponse.json({ error: 'Failed to remove logo' }, { status: 500 })
    }

    // Delete logo file from storage
    if (profile?.logo_url) {
      try {
        const filePath = profile.logo_url.split('/user-uploads/')[1]
        if (filePath) {
          await supabase.storage
            .from('user-uploads')
            .remove([filePath])
        }
      } catch (error) {
        console.error('Error deleting logo file:', error)
        // Don't fail the request if file deletion fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Logo removed successfully',
    })
  } catch (error) {
    console.error('Logo removal API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}