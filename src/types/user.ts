export type Religion = 'hindu' | 'muslim' | 'sikh' | 'christian' | 'jain' | 'buddhist' | 'all'
export type ProfileMode = 'person' | 'company'
export type ThemeMode = 'dark' | 'light' | 'system'
export type Language = 'en' | 'hi'

export interface User {
  id: string
  google_id: string
  email: string | null
  name: string
  language: Language
  religion: Religion
  primary_mode: ProfileMode
  theme: ThemeMode
  daily_downloads: number
  last_download_date: string | null
  selected_banner_id: string | null
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}

export interface PersonProfile {
  id: string
  user_id: string
  name: string
  designation: string | null
  photo_url: string | null
  phone: string | null
  city: string | null
  social_handle: string | null
  created_at: string
  updated_at: string
}

export interface CompanyProfile {
  id: string
  user_id: string
  company_name: string | null
  logo_url: string | null
  phone: string | null
  city: string | null
  created_at: string
  updated_at: string
}

export interface UserWithProfiles extends User {
  person_profile: PersonProfile | null
  company_profile: CompanyProfile | null
}

export interface UpdatePersonProfileData {
  name: string
  designation?: string
  phone?: string
  city?: string
  social_handle?: string
}

export interface UpdateCompanyProfileData {
  company_name?: string
  phone?: string
  city?: string
}

export interface UpdateUserData {
  language?: Language
  religion?: Religion
  primary_mode?: ProfileMode
  theme?: ThemeMode
  selected_banner_id?: string
}