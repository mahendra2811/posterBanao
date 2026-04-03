import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user (optional for view tracking)
    const { data: { user } } = await supabase.auth.getUser()

    const body = await request.json()
    const { template_id, view_source, session_id } = body

    // Validate required fields
    if (!template_id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 })
    }

    // Check if template exists and is active
    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('id, view_count')
      .eq('id', template_id)
      .eq('is_active', true)
      .single()

    if (templateError || !template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 })
    }

    // Record the view
    const viewData: any = {
      template_id: template.id,
      view_source: view_source || 'gallery', // gallery, search, trending, calendar, etc
      session_id: session_id || null, // For anonymous tracking
    }

    // Add user_id if authenticated
    if (user) {
      viewData.user_id = user.id
    }

    const { data: viewRecord, error: viewError } = await supabase
      .from('template_views')
      .insert(viewData)
      .select()
      .single()

    if (viewError) {
      console.error('Error recording template view:', viewError)
      return NextResponse.json({ error: 'Failed to record view' }, { status: 500 })
    }

    // Increment template view count (fire and forget)
    supabase
      .from('templates')
      .update({ view_count: template.view_count + 1 })
      .eq('id', template.id)
      .then(({ error }) => {
        if (error) {
          console.error('Error updating template view count:', error)
        }
      })

    return NextResponse.json({
      success: true,
      view_id: viewRecord.id,
      template_id: template.id,
    })
  } catch (error) {
    console.error('View analytics API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}