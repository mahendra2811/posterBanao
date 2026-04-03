"use client"

import { NextIntlClientProvider } from 'next-intl'
import { ThemeProvider } from './theme-provider'
import { QueryProvider } from './query-provider'
import { useMessages } from 'next-intl'

interface ProvidersProps {
  children: React.ReactNode
  locale: string
}

export function Providers({ children, locale }: ProvidersProps) {
  const messages = useMessages()

  return (
    <ThemeProvider>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  )
}