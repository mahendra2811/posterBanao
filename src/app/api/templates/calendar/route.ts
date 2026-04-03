import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Parse parameters
    const days = parseInt(searchParams.get('days') || '7', 10) // Default 7 days
    const religion = searchParams.get('religion')

    // Calculate date range
    const today = new Date().toISOString().split('T')[0]
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + days)
    const endDateStr = endDate.toISOString().split('T')[0]

    // Build query for upcoming events
    let query = supabase
      .from('templates')
      .select('*')
      .eq('is_active', true)
      .gte('event_date', today)
      .lte('event_date', endDateStr)
      .not('event_date', 'is', null)

    // Apply religion filter if provided
    if (religion && religion !== 'all') {
      query = query.or(`religion.eq.${religion},religion.eq.universal`)
    }

    // Order by event date (nearest first)
    query = query.order('event_date', { ascending: true })

    // Execute query
    const { data, error } = await query

    if (error) {
      console.error('Error fetching calendar templates:', error)
      return NextResponse.json({ error: 'Failed to fetch calendar templates' }, { status: 500 })
    }

    // Group by event date for better organization
    const groupedEvents: Record<string, typeof data> = {}
    if (data) {
      for (const template of data) {
        const date = template.event_date!
        if (!groupedEvents[date]) {
          groupedEvents[date] = []
        }
        groupedEvents[date].push(template)
      }
    }

    // Get the nearest upcoming event for hero display
    const nearestEvent = data && data.length > 0 ? data[0] : null

    return NextResponse.json({
      upcoming: data || [],
      groupedByDate: groupedEvents,
      nearestEvent,
      dateRange: {
        start: today,
        end: endDateStr,
        days,
      },
    })
  } catch (error) {
    console.error('Calendar templates API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}