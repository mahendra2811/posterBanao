import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const VALID_PLATFORMS = ['whatsapp', 'instagram', 'facebook', 'copy', 'save', 'other'] as const
type SharePlatform = typeof VALID_PLATFORMS[number]

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { template_id, download_id, platform, share_content } = body

    // Validate required fields
    if (!template_id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    if (!platform || !VALID_PLATFORMS.includes(platform)) {
      return NextResponse.json({
        error: `Invalid platform. Must be one of: ${VALID_PLATFORMS.join(', ')}`
      }, { status: 400 })
    }

    // Check if template exists
    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('id, slug')
      .eq('id', template_id)
      .eq('is_active', true)
      .single()

    if (templateError || !template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 })
    }

    // Validate download_id if provided
    if (download_id) {
      const { data: download, error: downloadError } = await supabase
        .from('downloads')
        .select('id')
        .eq('id', download_id)
        .eq('user_id', user.id)
        .single()

      if (downloadError || !download) {
        return NextResponse.json({ error: 'Invalid download reference' }, { status: 400 })
      }
    }

    // Record the share
    const { data: shareRecord, error: shareError } = await supabase
      .from('shares')
      .insert({
        user_id: user.id,
        template_id: template.id,
        download_id: download_id || null,
        platform: platform as SharePlatform,
        share_content: share_content || null, // Custom text, hashtags, etc
      })
      .select()
      .single()

    if (shareError) {
      console.error('Error recording share:', shareError)
      return NextResponse.json({ error: 'Failed to record share' }, { status: 500 })
    }

    // Increment template share count (fire and forget)
    supabase
      .from('templates')
      .update({ share_count: supabase.raw('share_count + 1') })
      .eq('id', template.id)
      .then(({ error }) => {
        if (error) {
          console.error('Error updating template share count:', error)
        }
      })

    return NextResponse.json({
      success: true,
      share_id: shareRecord.id,
      template_id: template.id,
      platform,
    })
  } catch (error) {
    console.error('Share analytics API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Parse query parameters
    const template_id = searchParams.get('template_id')
    const days = parseInt(searchParams.get('days') || '30', 10)

    // Validate inputs
    if (days < 1 || days > 365) {
      return NextResponse.json({ error: 'Days must be between 1 and 365' }, { status: 400 })
    }

    // Calculate date range
    const dateThreshold = new Date()
    dateThreshold.setDate(dateThreshold.getDate() - days)
    const thresholdStr = dateThreshold.toISOString()

    // Build query
    let query = supabase
      .from('shares')
      .select('platform, created_at')
      .eq('user_id', user.id)
      .gte('created_at', thresholdStr)

    // Filter by template if provided
    if (template_id) {
      query = query.eq('template_id', template_id)
    }

    const { data: shares, error: sharesError } = await query.order('created_at', { ascending: false })

    if (sharesError) {
      console.error('Error fetching share analytics:', sharesError)
      return NextResponse.json({ error: 'Failed to fetch share analytics' }, { status: 500 })
    }

    // Calculate platform stats
    const platformCounts: Record<string, number> = {}
    const dailyCounts: Record<string, number> = {}

    if (shares) {
      for (const share of shares) {
        // Platform stats
        platformCounts[share.platform] = (platformCounts[share.platform] || 0) + 1

        // Daily stats
        const date = share.created_at.split('T')[0]
        dailyCounts[date] = (dailyCounts[date] || 0) + 1
      }
    }

    return NextResponse.json({
      total_shares: shares?.length || 0,
      period_days: days,
      platform_breakdown: platformCounts,
      daily_breakdown: dailyCounts,
      shares: shares || [],
    })
  } catch (error) {
    console.error('Share analytics get API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}