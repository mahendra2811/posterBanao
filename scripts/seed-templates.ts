#!/usr/bin/env tsx

import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

// Initialize Supabase client with service role key for admin access
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error('Missing Supabase environment variables')
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

interface TemplateMetadata {
  id: string
  slug: string
  category: string
  religion: string
  event: string | null
  event_date: string | null
  title_hi: string | null
  title_en: string | null
  thumbnail_url: string
  template_json_path: string
  orientation: string
  languages: string[]
  is_premium: boolean
  is_active: boolean
  tags: string[]
}

interface BannerMetadata {
  id: string
  slug: string
  name: string
  thumbnail_url: string
  height_percent: number
  design_json: any
  sort_order: number
  is_active: boolean
}

async function seedTemplates() {
  console.log('🌱 Seeding templates...')

  try {
    // Read templates index
    const templatesIndexPath = path.join(process.cwd(), 'public/templates/data/index.json')
    const templatesData: TemplateMetadata[] = JSON.parse(fs.readFileSync(templatesIndexPath, 'utf8'))

    console.log(`Found ${templatesData.length} templates to seed`)

    for (const template of templatesData) {
      const { error } = await supabase
        .from('templates')
        .upsert(
          {
            id: template.id,
            slug: template.slug,
            category: template.category,
            religion: template.religion,
            event: template.event,
            event_date: template.event_date,
            title_hi: template.title_hi,
            title_en: template.title_en,
            thumbnail_url: template.thumbnail_url,
            template_json_path: template.template_json_path,
            orientation: template.orientation,
            languages: template.languages,
            is_premium: template.is_premium,
            is_active: template.is_active,
            tags: template.tags,
          },
          { onConflict: 'slug' }
        )

      if (error) {
        console.error(`Error seeding template ${template.slug}:`, error)
      } else {
        console.log(`✅ Seeded template: ${template.slug}`)
      }
    }

    console.log('✅ Templates seeding complete!')
  } catch (error) {
    console.error('❌ Error seeding templates:', error)
  }
}

async function seedBanners() {
  console.log('🏷️ Seeding banners...')

  try {
    // Read banners index
    const bannersIndexPath = path.join(process.cwd(), 'public/banners/data/index.json')
    const bannersIndexData = JSON.parse(fs.readFileSync(bannersIndexPath, 'utf8'))

    console.log(`Found ${bannersIndexData.length} banners to seed`)

    for (const bannerIndex of bannersIndexData) {
      // Read the actual banner design JSON
      const bannerDataPath = path.join(process.cwd(), `public${bannerIndex.design_json_path}`)
      const bannerDesign = JSON.parse(fs.readFileSync(bannerDataPath, 'utf8'))

      const bannerData: BannerMetadata = {
        id: bannerIndex.id,
        slug: bannerIndex.slug,
        name: bannerIndex.name,
        thumbnail_url: bannerIndex.thumbnail_url,
        height_percent: bannerIndex.height_percent,
        design_json: bannerDesign.design_json,
        sort_order: bannerIndex.sort_order,
        is_active: bannerIndex.is_active,
      }

      const { error } = await supabase
        .from('banner_designs')
        .upsert(bannerData, { onConflict: 'slug' })

      if (error) {
        console.error(`Error seeding banner ${bannerData.slug}:`, error)
      } else {
        console.log(`✅ Seeded banner: ${bannerData.slug}`)
      }
    }

    console.log('✅ Banners seeding complete!')
  } catch (error) {
    console.error('❌ Error seeding banners:', error)
  }
}

async function createTestProfiles() {
  console.log('👤 Creating test user profiles...')

  try {
    // Create test user 1
    const testUser1Id = 'test-user-1'
    const { error: userError1 } = await supabase
      .from('users')
      .upsert(
        {
          id: testUser1Id,
          google_id: 'test-google-id-1',
          email: 'test1@example.com',
          name: 'राज कुमार',
          language: 'hi',
          religion: 'hindu',
          primary_mode: 'person',
          theme: 'dark',
          onboarding_completed: true,
        },
        { onConflict: 'google_id' }
      )

    if (!userError1) {
      // Create person profile for test user 1
      await supabase
        .from('person_profiles')
        .upsert(
          {
            user_id: testUser1Id,
            name: 'राज कुमार',
            designation: 'समाजसेवी',
            phone: '+91 9876543210',
            city: 'मुंबई',
            social_handle: '@rajkumar',
          },
          { onConflict: 'user_id' }
        )

      // Create company profile for test user 1
      await supabase
        .from('company_profiles')
        .upsert(
          {
            user_id: testUser1Id,
            company_name: 'राज एंटरप्राइजेज',
            phone: '+91 9876543210',
            city: 'मुंबई',
          },
          { onConflict: 'user_id' }
        )

      console.log('✅ Created test user 1: राज कुमार')
    }

    // Create test user 2
    const testUser2Id = 'test-user-2'
    const { error: userError2 } = await supabase
      .from('users')
      .upsert(
        {
          id: testUser2Id,
          google_id: 'test-google-id-2',
          email: 'test2@example.com',
          name: 'Sarah Business',
          language: 'en',
          religion: 'all',
          primary_mode: 'company',
          theme: 'light',
          onboarding_completed: true,
        },
        { onConflict: 'google_id' }
      )

    if (!userError2) {
      // Create person profile for test user 2
      await supabase
        .from('person_profiles')
        .upsert(
          {
            user_id: testUser2Id,
            name: 'Sarah Business',
            designation: 'Entrepreneur',
            phone: '+91 9876543211',
            city: 'Delhi',
            social_handle: '@sarahbiz',
          },
          { onConflict: 'user_id' }
        )

      // Create company profile for test user 2
      await supabase
        .from('company_profiles')
        .upsert(
          {
            user_id: testUser2Id,
            company_name: 'Sarah\'s Store',
            phone: '+91 9876543211',
            city: 'Delhi',
          },
          { onConflict: 'user_id' }
        )

      console.log('✅ Created test user 2: Sarah Business')
    }

    console.log('✅ Test profiles seeding complete!')
  } catch (error) {
    console.error('❌ Error creating test profiles:', error)
  }
}

async function main() {
  console.log('🚀 Starting AI Banner seeding process...')
  console.log('Using Supabase URL:', supabaseUrl)

  await seedTemplates()
  await seedBanners()
  await createTestProfiles()

  console.log('🎉 Seeding complete!')
  console.log('\nNext steps:')
  console.log('1. Verify data in Supabase dashboard')
  console.log('2. Test template loading in the app')
  console.log('3. Test banner designs in the editor')
}

main().catch((error) => {
  console.error('❌ Seeding failed:', error)
  process.exit(1)
})