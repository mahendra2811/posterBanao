import { create } from 'zustand'
import { devtools, persist, createJSONStorage } from 'zustand/middleware'
import type { User, Language, Religion, ThemeMode, ProfileMode } from '@/types/user'

interface UserState {
  // User data
  user: User | null
  setUser: (user: User | null) => void

  // Preferences (persisted)
  language: Language
  setLanguage: (language: Language) => void
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void

  // Auth state
  isAuthenticated: boolean
  isLoading: boolean
  setIsLoading: (loading: boolean) => void

  // Onboarding
  onboardingStep: number
  setOnboardingStep: (step: number) => void
  onboardingData: {
    language?: Language
    religion?: Religion
    profileMode?: ProfileMode
    personData?: {
      name: string
      designation?: string
      phone?: string
      city?: string
      social_handle?: string
      photo?: File
    }
    companyData?: {
      company_name?: string
      phone?: string
      city?: string
      logo?: File
    }
  }
  updateOnboardingData: (data: Partial<UserState['onboardingData']>) => void
  resetOnboarding: () => void

  // Actions
  logout: () => void
  hydrateFromUser: (user: User) => void
}

export const useUserStore = create<UserState>()(
  persist(
    devtools((set, get) => ({
      // User data
      user: null,
      setUser: (user) => {
        set({
          user,
          isAuthenticated: !!user,
        })

        // Hydrate preferences from user data
        if (user) {
          get().hydrateFromUser(user)
        }
      },

      // Preferences
      language: 'en',
      setLanguage: (language) => set({ language }),
      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      // Auth state
      isAuthenticated: false,
      isLoading: true,
      setIsLoading: (isLoading) => set({ isLoading }),

      // Onboarding
      onboardingStep: 1,
      setOnboardingStep: (onboardingStep) => set({ onboardingStep }),
      onboardingData: {},
      updateOnboardingData: (data) => {
        const { onboardingData } = get()
        set({ onboardingData: { ...onboardingData, ...data } })
      },
      resetOnboarding: () => set({
        onboardingStep: 1,
        onboardingData: {}
      }),

      // Actions
      logout: () => set({
        user: null,
        isAuthenticated: false,
        onboardingStep: 1,
        onboardingData: {},
      }),

      hydrateFromUser: (user) => {
        set({
          language: user.language,
          theme: user.theme,
        })
      },
    }), {
      name: 'user-store',
    }),
    {
      name: 'user-preferences',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
      }),
    }
  )
)