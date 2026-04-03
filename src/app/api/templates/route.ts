import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const category = searchParams.get('category')
    const religion = searchParams.get('religion')
    const search = searchParams.get('search')
    const event = searchParams.get('event')
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 100) // Max 100 per page
    const sortBy = searchParams.get('sort') || 'sort_order'

    // Validate pagination
    if (page < 1) {
      return NextResponse.json({ error: 'Page must be >= 1' }, { status: 400 })
    }
    if (limit < 1) {
      return NextResponse.json({ error: 'Limit must be >= 1' }, { status: 400 })
    }

    // Start building query
    let query = supabase
      .from('templates')
      .select('*', { count: 'exact' })
      .eq('is_active', true)

    // Apply religion filter
    if (religion && religion !== 'all') {
      query = query.or(`religion.eq.${religion},religion.eq.universal`)
    }

    // Apply category filter
    if (category) {
      query = query.eq('category', category)
    }

    // Apply event filter
    if (event) {
      query = query.eq('event', event)
    }

    // Apply search filter
    if (search && search.trim().length > 0) {
      const searchTerm = search.trim()
      // Search in title_en, title_hi, event, and tags
      query = query.or(
        `title_en.ilike.%${searchTerm}%,title_hi.ilike.%${searchTerm}%,event.ilike.%${searchTerm}%,tags.cs.{${searchTerm}}`
      )
    }

    // Apply sorting
    const validSortFields = ['sort_order', 'download_count', 'view_count', 'created_at']
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'sort_order'

    if (sortField === 'sort_order') {
      query = query.order('sort_order', { ascending: true })
      // Secondary sort by download count for templates with same sort order
      query = query.order('download_count', { ascending: false })
    } else {
      query = query.order(sortField, { ascending: false })
    }

    // Apply pagination
    const offset = (page - 1) * limit
    query = query.range(offset, offset + limit - 1)

    // Execute query
    const { data, error, count } = await query

    if (error) {
      console.error('Error fetching templates:', error)
      return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 })
    }

    // Calculate pagination info
    const totalPages = count ? Math.ceil(count / limit) : 0
    const hasMore = page < totalPages

    return NextResponse.json({
      templates: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages,
        hasMore,
      },
      filters: {
        category,
        religion,
        search,
        event,
        sortBy: sortField,
      },
    })
  } catch (error) {
    console.error('Templates API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}