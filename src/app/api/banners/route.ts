import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Fetch all active banner designs
    const { data: banners, error } = await supabase
      .from('banner_designs')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('Error fetching banners:', error)
      return NextResponse.json({ error: 'Failed to fetch banner designs' }, { status: 500 })
    }

    // Transform for client use
    const bannersWithMeta = (banners || []).map(banner => ({
      id: banner.id,
      name: banner.name,
      description: banner.description,
      preview_url: banner.preview_url,
      template_data: banner.template_data, // Fabric.js JSON for banner section
      height_percentage: banner.height_percentage, // 10-40%
      supports_modes: banner.supports_modes, // ['person', 'company'] or ['both']
      style_tags: banner.style_tags, // ['modern', 'formal', 'elegant']
      color_adaptable: banner.color_adaptable, // Can auto-match colors
      sort_order: banner.sort_order,
    }))

    return NextResponse.json({
      banners: bannersWithMeta,
      total: bannersWithMeta.length,
      categories: {
        modern: bannersWithMeta.filter(b => b.style_tags?.includes('modern')),
        formal: bannersWithMeta.filter(b => b.style_tags?.includes('formal')),
        elegant: bannersWithMeta.filter(b => b.style_tags?.includes('elegant')),
        creative: bannersWithMeta.filter(b => b.style_tags?.includes('creative')),
      }
    })
  } catch (error) {
    console.error('Banners API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}