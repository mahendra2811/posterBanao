export const FREE_DAILY_LIMIT = 5
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const EXPORT_JPEG_QUALITY = 0.92
export const BRAND_CREDIT_TEXT = 'Made with AI Banner'
export const WATERMARK_TEXT = 'AI Banner'

export const RELIGION_OPTIONS = [
  { value: 'hindu', labelKey: 'religions.hindu' },
  { value: 'muslim', labelKey: 'religions.muslim' },
  { value: 'sikh', labelKey: 'religions.sikh' },
  { value: 'christian', labelKey: 'religions.christian' },
  { value: 'jain', labelKey: 'religions.jain' },
  { value: 'buddhist', labelKey: 'religions.buddhist' },
  { value: 'all', labelKey: 'religions.all' },
] as const

export const TEMPLATE_CATEGORIES = [
  'hindu_festival',
  'muslim_festival',
  'sikh_festival',
  'christian_festival',
  'jain_festival',
  'buddhist_festival',
  'political',
  'business',
  'daily_greeting',
  'birthday',
  'anniversary',
  'national_day',
  'motivational',
  'social',
  'congratulations',
  'condolence',
  'welcome',
  'farewell'
] as const

export const CATEGORY_RELIGION_MAP: Record<string, string> = {
  hindu_festival: 'hindu',
  muslim_festival: 'muslim',
  sikh_festival: 'sikh',
  christian_festival: 'christian',
  jain_festival: 'jain',
  buddhist_festival: 'buddhist',
}

// Categories shown to ALL users regardless of religion
export const UNIVERSAL_CATEGORIES = [
  'political',
  'business',
  'daily_greeting',
  'birthday',
  'anniversary',
  'national_day',
  'motivational',
  'social',
  'congratulations',
  'condolence',
  'welcome',
  'farewell'
]

export const CATEGORY_LABELS = {
  hindu_festival: 'religions.hinduFestivals',
  muslim_festival: 'religions.muslimFestivals',
  sikh_festival: 'religions.sikhFestivals',
  christian_festival: 'religions.christianFestivals',
  jain_festival: 'religions.jainFestivals',
  buddhist_festival: 'religions.buddhistFestivals',
  political: 'templates.political',
  business: 'templates.business',
  daily_greeting: 'templates.daily',
  birthday: 'templates.birthday',
  anniversary: 'templates.anniversary',
  national_day: 'templates.national',
  motivational: 'templates.motivational',
  social: 'templates.social',
  congratulations: 'templates.congratulations',
  condolence: 'templates.condolence',
  welcome: 'templates.welcome',
  farewell: 'templates.farewell',
} as const

export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिंदी' },
] as const

export const THEME_OPTIONS = [
  { value: 'light', labelKey: 'settings.light' },
  { value: 'dark', labelKey: 'settings.dark' },
  { value: 'system', labelKey: 'settings.system' },
] as const

// Share platform URLs and configs
export const SHARE_PLATFORMS = {
  whatsapp: {
    name: 'WhatsApp',
    color: '#25D366',
    icon: 'MessageCircle',
  },
  instagram: {
    name: 'Instagram',
    color: '#E4405F',
    icon: 'Instagram',
  },
  facebook: {
    name: 'Facebook',
    color: '#1877F2',
    icon: 'Facebook',
  },
  twitter: {
    name: 'Twitter',
    color: '#1DA1F2',
    icon: 'Twitter',
  },
} as const

// Routes that don't require authentication
export const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/auth/callback',
  '/templates',
] as const

// Routes that require onboarding to be completed
export const PROTECTED_ROUTES = [
  '/dashboard',
  '/editor',
  '/share',
  '/profile',
  '/settings',
] as const

export const API_ENDPOINTS = {
  // Auth
  login: '/api/auth/login',
  logout: '/api/auth/logout',
  callback: '/api/auth/callback',

  // Profile
  profile: '/api/profile',
  personProfile: '/api/profile/person',
  companyProfile: '/api/profile/company',
  uploadPhoto: '/api/profile/photo',
  uploadLogo: '/api/profile/logo',

  // Settings
  updateLanguage: '/api/settings/language',
  updateReligion: '/api/settings/religion',
  updateTheme: '/api/settings/theme',
  deleteAccount: '/api/settings/account',

  // Templates
  templates: '/api/templates',
  template: (slug: string) => `/api/templates/${slug}`,
  calendar: '/api/templates/calendar',
  trending: '/api/templates/trending',

  // Banners
  banners: '/api/banners',

  // Downloads
  download: '/api/downloads',
  downloadHistory: '/api/downloads/history',

  // Favorites
  favorites: '/api/favorites',
  favorite: (templateId: string) => `/api/favorites/${templateId}`,

  // Analytics
  trackView: '/api/analytics/view',
  trackShare: '/api/analytics/share',
} as const

// Error messages
export const ERRORS = {
  NETWORK_ERROR: 'Network error. Please try again.',
  INVALID_FILE_TYPE: 'Please select a valid image file.',
  FILE_TOO_LARGE: 'File size must be under 5MB.',
  LOGIN_REQUIRED: 'Please sign in to continue.',
  PROFILE_INCOMPLETE: 'Please complete your profile first.',
  DOWNLOAD_LIMIT_EXCEEDED: 'Daily download limit reached.',
  TEMPLATE_NOT_FOUND: 'Template not found.',
  SESSION_EXPIRED: 'Your session has expired. Please sign in again.',
} as const