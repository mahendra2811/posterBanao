import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Get user's uploaded files to delete from storage
    const { data: userFiles, error: userFilesError } = await supabase
      .from('person_profiles')
      .select('photo_url')
      .eq('user_id', user.id)
      .single()

    const { data: companyFiles, error: companyFilesError } = await supabase
      .from('company_profiles')
      .select('logo_url')
      .eq('user_id', user.id)
      .single()

    // Delete user data in order (foreign keys first)
    const tables = [
      'template_views',
      'shares',
      'downloads',
      'favorites',
      'person_profiles',
      'company_profiles',
    ]

    for (const table of tables) {
      const { error } = await supabase
        .from(table as any)
        .delete()
        .eq('user_id', user.id)

      if (error) {
        console.error(`Error deleting from ${table}:`, error)
        // Continue with deletion even if some tables fail
      }
    }

    // Delete user record
    const { error: userDeleteError } = await supabase
      .from('users')
      .delete()
      .eq('id', user.id)

    if (userDeleteError) {
      console.error('Error deleting user record:', userDeleteError)
      return NextResponse.json({ error: 'Failed to delete user account' }, { status: 500 })
    }

    // Delete files from storage
    const filesToDelete: string[] = []

    if (userFiles?.photo_url) {
      const photoPath = userFiles.photo_url.split('/user-uploads/')[1]
      if (photoPath) filesToDelete.push(photoPath)
    }

    if (companyFiles?.logo_url) {
      const logoPath = companyFiles.logo_url.split('/user-uploads/')[1]
      if (logoPath) filesToDelete.push(logoPath)
    }

    // Delete all user files in one batch
    if (filesToDelete.length > 0) {
      const { error: storageError } = await supabase.storage
        .from('user-uploads')
        .remove(filesToDelete)

      if (storageError) {
        console.error('Error deleting user files:', storageError)
        // Don't fail the request if file deletion fails
      }
    }

    // Sign out the user from Supabase Auth
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) {
      console.error('Error signing out user:', signOutError)
      // Don't fail the request if sign out fails
    }

    return NextResponse.json({
      success: true,
      message: 'Account deleted successfully',
    })
  } catch (error) {
    console.error('Account deletion API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}