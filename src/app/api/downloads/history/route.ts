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

    // Get download history with template details
    const { data: downloads, error: downloadsError, count } = await supabase
      .from('downloads')
      .select(`
        id,
        created_at,
        profile_mode,
        has_watermark,
        templates (
          id,
          slug,
          title_en,
          title_hi,
          preview_url,
          category,
          religion,
          event
        )
      `, { count: 'exact' })
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .range((page - 1) * limit, page * limit - 1)

    if (downloadsError) {
      console.error('Error fetching download history:', downloadsError)
      return NextResponse.json({ error: 'Failed to fetch download history' }, { status: 500 })
    }

    // Calculate pagination info
    const totalPages = count ? Math.ceil(count / limit) : 0
    const hasMore = page < totalPages

    // Get stats for current user
    const { data: statsData, error: statsError } = await supabase
      .from('downloads')
      .select('created_at, has_watermark')
      .eq('user_id', user.id)

    let stats = {
      total_downloads: 0,
      this_month: 0,
      without_watermark: 0,
      with_watermark: 0,
    }

    if (!statsError && statsData) {
      const now = new Date()
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)

      stats = {
        total_downloads: statsData.length,
        this_month: statsData.filter(d =>
          new Date(d.created_at) >= thisMonthStart
        ).length,
        without_watermark: statsData.filter(d => !d.has_watermark).length,
        with_watermark: statsData.filter(d => d.has_watermark).length,
      }
    }

    // Group downloads by date for better UX
    const downloadsByDate: Record<string, typeof downloads> = {}
    if (downloads) {
      for (const download of downloads) {
        const date = download.created_at.split('T')[0]
        if (!downloadsByDate[date]) {
          downloadsByDate[date] = []
        }
        downloadsByDate[date].push(download)
      }
    }

    return NextResponse.json({
      downloads: downloads || [],
      downloads_by_date: downloadsByDate,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
        has_more: hasMore,
      },
      stats,
    })
  } catch (error) {
    console.error('Download history API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}