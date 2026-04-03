import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { EditorState } from '@/types/editor'
import { DEFAULT_EDITOR_STATE } from '@/types/editor'
import type { PersonProfile, CompanyProfile } from '@/types/user'

export const useEditorStore = create<EditorState>()(
  devtools((set, get) => ({
    ...DEFAULT_EDITOR_STATE,

    // Template
    setTemplate: (template) => set({ template }),

    // Profile mode
    setProfileMode: (profileMode) => set({ profileMode }),

    // Editable fields
    setName: (name) => set({ name }),
    setDesignation: (designation) => set({ designation }),
    setCompanyName: (companyName) => set({ companyName }),
    setGreetingText: (greetingText) => set({ greetingText }),

    // Custom text lines
    addCustomTextLine: () => {
      const { customTextLines } = get()
      set({ customTextLines: [...customTextLines, ''] })
    },
    updateCustomTextLine: (index, text) => {
      const { customTextLines } = get()
      const newLines = [...customTextLines]
      newLines[index] = text
      set({ customTextLines: newLines })
    },
    removeCustomTextLine: (index) => {
      const { customTextLines } = get()
      const newLines = customTextLines.filter((_, i) => i !== index)
      set({ customTextLines: newLines })
    },

    // Photo
    setPhotoUrl: (photoUrl) => set({ photoUrl }),
    setPhotoPosition: (photoPosition) => set({ photoPosition }),
    setPhotoZoom: (photoZoom) => set({ photoZoom }),

    // Logo
    setLogoUrl: (logoUrl) => set({ logoUrl }),

    // Banner
    setSelectedBanner: (selectedBanner) => set({ selectedBanner }),
    setBannerColorTheme: (bannerColorTheme) => set({ bannerColorTheme }),

    // Canvas state
    setCanvasReady: (canvasReady) => set({ canvasReady }),
    setIsExporting: (isExporting) => set({ isExporting }),

    // Actions
    reset: () => set(DEFAULT_EDITOR_STATE),

    loadFromProfile: (personProfile: PersonProfile | null, companyProfile: CompanyProfile | null) => {
      const { profileMode } = get()

      if (profileMode === 'person' && personProfile) {
        set({
          name: personProfile.name || '',
          designation: personProfile.designation || '',
          photoUrl: personProfile.photo_url,
        })
      } else if (profileMode === 'company' && companyProfile) {
        set({
          name: personProfile?.name || '',
          companyName: companyProfile.company_name || '',
          logoUrl: companyProfile.logo_url,
        })
      }
    },
  }), {
    name: 'editor-store',
  })
)