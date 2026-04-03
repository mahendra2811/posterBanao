import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 50) // Max 50
    const days = parseInt(searchParams.get('days') || '7', 10) // Default last 7 days
    const religion = searchParams.get('religion')

    // Validate inputs
    if (limit < 1) {
      return NextResponse.json({ error: 'Limit must be >= 1' }, { status: 400 })
    }
    if (days < 1 || days > 30) {
      return NextResponse.json({ error: 'Days must be between 1 and 30' }, { status: 400 })
    }

    // Calculate date range for trending (last N days)
    const dateThreshold = new Date()
    dateThreshold.setDate(dateThreshold.getDate() - days)
    const thresholdStr = dateThreshold.toISOString()

    // Build trending query - templates with highest engagement in time period
    let query = supabase
      .from('templates')
      .select(`
        *,
        template_views!inner(created_at)
      `)
      .eq('is_active', true)
      .gte('template_views.created_at', thresholdStr)

    // Apply religion filter if provided
    if (religion && religion !== 'all') {
      query = query.or(`religion.eq.${religion},religion.eq.universal`)
    }

    // Execute query to get view counts per template
    const { data: viewData, error: viewError } = await query

    if (viewError) {
      console.error('Error fetching trending data:', viewError)
      return NextResponse.json({ error: 'Failed to fetch trending templates' }, { status: 500 })
    }

    // Count views per template and sort by popularity
    const templateViews: Record<string, number> = {}

    if (viewData) {
      for (const item of viewData) {
        const templateId = item.id
        templateViews[templateId] = (templateViews[templateId] || 0) + 1
      }
    }

    // Get unique templates sorted by view count
    const uniqueTemplates = viewData ?
      Array.from(new Map(viewData.map(item => [item.id, item])).values()) : []

    const trendingTemplates = uniqueTemplates
      .sort((a, b) => {
        const aViews = templateViews[a.id] || 0
        const bViews = templateViews[b.id] || 0
        if (aViews !== bViews) return bViews - aViews // Sort by views desc
        return b.download_count - a.download_count // Secondary sort by downloads
      })
      .slice(0, limit)
      .map(template => ({
        ...template,
        trending_score: templateViews[template.id] || 0
      }))

    return NextResponse.json({
      templates: trendingTemplates,
      period: {
        days,
        since: thresholdStr,
      },
      total: trendingTemplates.length,
    })
  } catch (error) {
    console.error('Trending templates API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}