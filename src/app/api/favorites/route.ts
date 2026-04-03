import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Parse pagination parameters
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 100)

    // Validate pagination
    if (page < 1) {
      return NextResponse.json({ error: 'Page must be >= 1' }, { status: 400 })
    }
    if (limit < 1) {
      return NextResponse.json({ error: 'Limit must be >= 1' }, { status: 400 })
    }

    // Get user's favorites with template details
    const { data: favorites, error: favoritesError, count } = await supabase
      .from('favorites')
      .select(`
        id,
        created_at,
        templates (
          id,
          slug,
          title_en,
          title_hi,
          preview_url,
          category,
          religion,
          event,
          download_count,
          view_count
        )
      `, { count: 'exact' })
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .range((page - 1) * limit, page * limit - 1)

    if (favoritesError) {
      console.error('Error fetching favorites:', favoritesError)
      return NextResponse.json({ error: 'Failed to fetch favorites' }, { status: 500 })
    }

    // Calculate pagination info
    const totalPages = count ? Math.ceil(count / limit) : 0
    const hasMore = page < totalPages

    // Extract just the templates for cleaner response
    const favoriteTemplates = (favorites || []).map(fav => ({
      ...fav.templates,
      favorited_at: fav.created_at,
      favorite_id: fav.id,
    }))

    return NextResponse.json({
      templates: favoriteTemplates,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
        has_more: hasMore,
      },
    })
  } catch (error) {
    console.error('Favorites API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { template_id } = body

    // Validate template_id
    if (!template_id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    // Check if template exists and is active
    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('id')
      .eq('id', template_id)
      .eq('is_active', true)
      .single()

    if (templateError || !template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 })
    }

    // Check if already favorited
    const { data: existingFavorite, error: existingError } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('template_id', template_id)
      .single()

    if (existingError && existingError.code !== 'PGRST116') {
      console.error('Error checking existing favorite:', existingError)
      return NextResponse.json({ error: 'Failed to check favorite status' }, { status: 500 })
    }

    if (existingFavorite) {
      return NextResponse.json({ error: 'Template already in favorites' }, { status: 409 })
    }

    // Add to favorites
    const { data: newFavorite, error: favoriteError } = await supabase
      .from('favorites')
      .insert({
        user_id: user.id,
        template_id: template_id,
      })
      .select()
      .single()

    if (favoriteError) {
      console.error('Error adding to favorites:', favoriteError)
      return NextResponse.json({ error: 'Failed to add to favorites' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Template added to favorites',
      favorite_id: newFavorite.id,
    })
  } catch (error) {
    console.error('Add favorite API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}