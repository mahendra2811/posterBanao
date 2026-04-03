export type TemplateCategory = 'hindu_festival' | 'muslim_festival' | 'sikh_festival' | 'christian_festival' | 'jain_festival' | 'buddhist_festival' | 'political' | 'business' | 'daily_greeting' | 'birthday' | 'anniversary' | 'national_day' | 'motivational' | 'social' | 'congratulations' | 'condolence' | 'welcome' | 'farewell'

export type TemplateOrientation = 'vertical' | 'horizontal' | 'square'

export interface TemplateMetadata {
  id: string
  slug: string
  category: TemplateCategory
  religion: string
  event: string | null
  event_date: string | null
  title_hi: string | null
  title_en: string | null
  thumbnail_url: string
  template_json_path: string
  orientation: TemplateOrientation
  languages: string[]
  is_premium: boolean
  download_count: number
  view_count: number
  tags: string[]
  created_at: string
}

export interface TemplateLayer {
  id: string
  type: 'image' | 'text'
  src?: string
  content?: string | Record<string, string>
  position: { x: number; y: number }
  size?: { width: number; height: number }
  style?: {
    fontFamily?: string
    fontSize?: number
    color?: string
    textAlign?: string
    shadow?: { color: string; blur: number; offsetX: number; offsetY: number }
    maxWidth?: number
  }
  frame?: {
    type: 'circle' | 'rounded' | 'square'
    border?: { width: number; color: string }
  }
  zIndex: number
  locked?: boolean
  editable?: boolean
  optional?: boolean
  userEditable?: boolean
  allowReposition?: boolean
  allowZoom?: boolean
  anchor?: string
}

export interface TemplateJSON {
  id: string
  version: number
  metadata: {
    category: string
    religion: string
    event: string
    eventDate: string
    title: Record<string, string>
    tags: string[]
  }
  canvas: {
    width: number
    height: number
    orientation: TemplateOrientation
    backgroundColor: string
    supportedFormats: string[]
  }
  assets: Record<string, string>
  layers: TemplateLayer[]
  bannerArea: {
    y: number
    height: number
  }
}

export interface BannerDesign {
  id: string
  slug: string
  name: string
  thumbnail_url: string
  height_percent: number
  design_json: any
  sort_order: number
  is_active: boolean
  created_at: string
}

export type BannerColorTheme = 'golden' | 'blue' | 'red' | 'green' | 'white' | 'dark' | 'orange' | 'pink' | 'auto'

export const BANNER_THEMES: Record<BannerColorTheme, { from: string; to: string }> = {
  auto: { from: '#888888', to: '#AAAAAA' },
  golden: { from: '#D4A017', to: '#F5D76E' },
  blue: { from: '#1E6FD9', to: '#5BA3F5' },
  red: { from: '#DC2626', to: '#F87171' },
  green: { from: '#16A34A', to: '#4ADE80' },
  white: { from: '#F5F5F5', to: '#FFFFFF' },
  dark: { from: '#1A1A2E', to: '#16213E' },
  orange: { from: '#FF6B00', to: '#FF9A44' },
  pink: { from: '#FF136F', to: '#FF6B9D' },
}

export interface TemplateFilters {
  category?: TemplateCategory
  religion?: string
  search?: string
  tags?: string[]
}

export interface TemplateSearchParams extends TemplateFilters {
  page?: number
  limit?: number
  sortBy?: 'created_at' | 'download_count' | 'view_count'
  sortOrder?: 'asc' | 'desc'
}

export interface DownloadRecord {
  id: string
  user_id: string
  template_id: string
  banner_id: string | null
  profile_mode: 'person' | 'company'
  had_watermark: boolean
  created_at: string
  template?: TemplateMetadata
  banner?: BannerDesign
}

export interface Favorite {
  id: string
  user_id: string
  template_id: string
  created_at: string
  template?: TemplateMetadata
}

export interface Share {
  id: string
  user_id: string
  template_id: string
  platform: string
  created_at: string
}