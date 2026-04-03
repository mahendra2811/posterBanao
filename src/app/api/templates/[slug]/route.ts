import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { readFile } from 'fs/promises'
import { join } from 'path'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    if (!slug) {
      return NextResponse.json({ error: 'Template slug is required' }, { status: 400 })
    }

    // Get template metadata from database
    const { data: template, error } = await supabase
      .from('templates')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Template not found' }, { status: 404 })
      }
      console.error('Error fetching template:', error)
      return NextResponse.json({ error: 'Failed to fetch template' }, { status: 500 })
    }

    // Increment view count
    const { error: viewError } = await supabase
      .from('templates')
      .update({ view_count: template.view_count + 1 })
      .eq('id', template.id)

    if (viewError) {
      console.error('Error updating view count:', viewError)
      // Don't fail the request if view count update fails
    }

    // Track view in analytics (if user is authenticated)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      // Insert view record
      await supabase
        .from('template_views')
        .insert({
          user_id: user.id,
          template_id: template.id,
        })
        .select()
        .single()
      // Ignore errors for analytics
    }

    // Read template JSON file
    let templateJson = null
    try {
      const templatePath = join(process.cwd(), 'public', template.template_json_path)
      const jsonContent = await readFile(templatePath, 'utf8')
      templateJson = JSON.parse(jsonContent)
    } catch (fileError) {
      console.error('Error reading template JSON file:', fileError)
      return NextResponse.json({ error: 'Template data not found' }, { status: 404 })
    }

    return NextResponse.json({
      metadata: template,
      templateJson,
    })
  } catch (error) {
    console.error('Template API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}