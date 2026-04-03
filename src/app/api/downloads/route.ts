import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const FREE_DAILY_LIMIT = 5

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { template_id, banner_id, profile_mode, settings } = body

    // Validate required fields
    if (!template_id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    // Check if template exists
    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('id, slug, download_count')
      .eq('id', template_id)
      .eq('is_active', true)
      .single()

    if (templateError || !template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 })
    }

    // Get user's current daily download count
    const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD

    const { count: todayDownloads, error: countError } = await supabase
      .from('downloads')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .gte('created_at', `${today}T00:00:00Z`)
      .lt('created_at', `${today}T23:59:59Z`)

    if (countError) {
      console.error('Error checking download count:', countError)
      return NextResponse.json({ error: 'Failed to check download quota' }, { status: 500 })
    }

    const currentCount = todayDownloads || 0
    const hasWatermark = currentCount >= FREE_DAILY_LIMIT

    // Record the download
    const { data: downloadRecord, error: downloadError } = await supabase
      .from('downloads')
      .insert({
        user_id: user.id,
        template_id: template.id,
        banner_id,
        profile_mode, // 'person' or 'company'
        settings: settings || {}, // Editor settings like custom text, colors, etc
        has_watermark: hasWatermark,
      })
      .select()
      .single()

    if (downloadError) {
      console.error('Error recording download:', downloadError)
      return NextResponse.json({ error: 'Failed to record download' }, { status: 500 })
    }

    // Increment template download count
    const { error: updateError } = await supabase
      .from('templates')
      .update({ download_count: template.download_count + 1 })
      .eq('id', template.id)

    if (updateError) {
      console.error('Error updating template download count:', updateError)
      // Don't fail the request if this update fails
    }

    // Update user's daily download count in users table
    const { error: userUpdateError } = await supabase
      .from('users')
      .update({ daily_downloads: currentCount + 1 })
      .eq('id', user.id)

    if (userUpdateError) {
      console.error('Error updating user daily downloads:', userUpdateError)
      // Don't fail the request if this update fails
    }

    return NextResponse.json({
      success: true,
      download_id: downloadRecord.id,
      has_watermark: hasWatermark,
      remaining_downloads: Math.max(0, FREE_DAILY_LIMIT - (currentCount + 1)),
      daily_limit: FREE_DAILY_LIMIT,
      resets_at: `${today}T23:59:59Z`,
    })
  } catch (error) {
    console.error('Downloads API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Get today's download count
    const today = new Date().toISOString().split('T')[0]

    const { count: todayDownloads, error: countError } = await supabase
      .from('downloads')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .gte('created_at', `${today}T00:00:00Z`)
      .lt('created_at', `${today}T23:59:59Z`)

    if (countError) {
      console.error('Error checking download count:', countError)
      return NextResponse.json({ error: 'Failed to check download quota' }, { status: 500 })
    }

    const currentCount = todayDownloads || 0

    return NextResponse.json({
      downloads_today: currentCount,
      remaining_downloads: Math.max(0, FREE_DAILY_LIMIT - currentCount),
      daily_limit: FREE_DAILY_LIMIT,
      resets_at: `${today}T23:59:59Z`,
      next_watermark: currentCount >= FREE_DAILY_LIMIT,
    })
  } catch (error) {
    console.error('Download quota API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}