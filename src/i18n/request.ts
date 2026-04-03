import { getRequestConfig } from 'next-intl/server'
import { cookies } from 'next/headers'
import { defaultLocale, locales, type Locale } from './config'

export default getRequestConfig(async () => {
  // Get locale from cookie or fall back to default
  const cookieStore = await cookies()
  const locale = cookieStore.get('locale')?.value as Locale ?? defaultLocale

  // Validate locale
  const validLocale = locales.includes(locale) ? locale : defaultLocale

  return {
    locale: validLocale,
    messages: (await import(`../../messages/${validLocale}.json`)).default
  }
})