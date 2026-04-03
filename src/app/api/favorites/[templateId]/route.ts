import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ templateId: string }> }
) {
  try {
    const supabase = await createClient()
    const { templateId } = await params

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    if (!templateId) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    // Find and delete the favorite
    const { data: deletedFavorite, error: deleteError } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('template_id', templateId)
      .select()
      .single()

    if (deleteError) {
      if (deleteError.code === 'PGRST116') {
        return NextResponse.json({ error: 'Template not in favorites' }, { status: 404 })
      }
      console.error('Error removing from favorites:', deleteError)
      return NextResponse.json({ error: 'Failed to remove from favorites' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Template removed from favorites',
      favorite_id: deletedFavorite.id,
    })
  } catch (error) {
    console.error('Remove favorite API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ templateId: string }> }
) {
  try {
    const supabase = await createClient()
    const { templateId } = await params

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    if (!templateId) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    // Check if template is favorited
    const { data: favorite, error: favoriteError } = await supabase
      .from('favorites')
      .select('id, created_at')
      .eq('user_id', user.id)
      .eq('template_id', templateId)
      .single()

    if (favoriteError && favoriteError.code !== 'PGRST116') {
      console.error('Error checking favorite status:', favoriteError)
      return NextResponse.json({ error: 'Failed to check favorite status' }, { status: 500 })
    }

    const isFavorited = !!favorite
    const favoritedAt = favorite ? favorite.created_at : null

    return NextResponse.json({
      is_favorited: isFavorited,
      favorited_at: favoritedAt,
      favorite_id: favorite?.id || null,
    })
  } catch (error) {
    console.error('Check favorite API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}