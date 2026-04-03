export const locales = ['en', 'hi'] as const
export type Locale = typeof locales[number]

export const defaultLocale: Locale = 'en'

export const localeNames = {
  en: 'English',
  hi: 'हिंदी',
} as const