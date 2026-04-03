import type { BannerColorTheme, BannerDesign, TemplateJSON } from './template'
import type { ProfileMode } from './user'

export interface EditorState {
  // Template
  template: TemplateJSON | null
  setTemplate: (t: TemplateJSON | null) => void

  // Profile mode
  profileMode: ProfileMode
  setProfileMode: (m: ProfileMode) => void

  // Editable fields
  name: string
  setName: (n: string) => void
  designation: string
  setDesignation: (d: string) => void
  companyName: string
  setCompanyName: (c: string) => void
  greetingText: string
  setGreetingText: (g: string) => void
  customTextLines: string[]
  addCustomTextLine: () => void
  updateCustomTextLine: (index: number, text: string) => void
  removeCustomTextLine: (index: number) => void

  // Photo
  photoUrl: string | null
  setPhotoUrl: (url: string | null) => void
  photoPosition: { x: number; y: number }
  setPhotoPosition: (p: { x: number; y: number }) => void
  photoZoom: number
  setPhotoZoom: (z: number) => void

  // Logo
  logoUrl: string | null
  setLogoUrl: (url: string | null) => void

  // Banner
  selectedBanner: BannerDesign | null
  setSelectedBanner: (b: BannerDesign | null) => void
  bannerColorTheme: BannerColorTheme
  setBannerColorTheme: (c: BannerColorTheme) => void

  // Canvas state
  canvasReady: boolean
  setCanvasReady: (ready: boolean) => void
  isExporting: boolean
  setIsExporting: (exporting: boolean) => void

  // Actions
  reset: () => void
  loadFromProfile: (personProfile: any, companyProfile: any) => void
}

export interface ExportOptions {
  format: 'jpeg' | 'png'
  quality: number
  addWatermark: boolean
  addBrandCredit: boolean
  width?: number
  height?: number
}

export interface CropArea {
  x: number
  y: number
  width: number
  height: number
}

export interface PhotoCropState {
  isOpen: boolean
  imageUrl: string | null
  crop: { x: number; y: number }
  zoom: number
  aspect: number
  croppedAreaPixels: CropArea | null
}

export interface BannerSelectorState {
  isOpen: boolean
  selectedBannerId: string | null
}

export interface EditorError {
  field: string
  message: string
}

export interface EditorValidation {
  isValid: boolean
  errors: EditorError[]
}

export const DEFAULT_EDITOR_STATE = {
  template: null,
  profileMode: 'person' as ProfileMode,
  name: '',
  designation: '',
  companyName: '',
  greetingText: '',
  customTextLines: [],
  photoUrl: null,
  photoPosition: { x: 0, y: 0 },
  photoZoom: 1,
  logoUrl: null,
  selectedBanner: null,
  bannerColorTheme: 'auto' as BannerColorTheme,
  canvasReady: false,
  isExporting: false,
}

export const EXPORT_DEFAULTS: ExportOptions = {
  format: 'jpeg',
  quality: 0.92,
  addWatermark: false,
  addBrandCredit: true,
}