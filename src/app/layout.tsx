import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import { Toaster } from 'sonner'
import { Providers } from '@/components/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Banner — Create stunning posters in 30 seconds',
  description: 'Festival greetings, political posters, business promotions. Free poster maker for India with 200+ templates in Hindi and English.',
  keywords: 'poster maker, festival greetings, political posters, business promotions, AI Banner, India, Hindi, English',
  authors: [{ name: 'AI Banner Team' }],
  creator: 'AI Banner',
  publisher: 'AI Banner',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'AI Banner — Create stunning posters in 30 seconds',
    description: 'Festival greetings, political posters, business promotions. Free poster maker for India.',
    url: 'https://aibanner.example.com',
    siteName: 'AI Banner',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Banner - Poster Maker',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Banner — Create stunning posters in 30 seconds',
    description: 'Festival greetings, political posters, business promotions. Free poster maker for India.',
    images: ['/og-image.jpg'],
    creator: '@aibanner',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/apple-touch-icon-precomposed.png',
    },
  },
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <Providers locale={locale}>
            {children}
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'hsl(var(--card))',
                  color: 'hsl(var(--card-foreground))',
                  border: '1px solid hsl(var(--border))',
                },
              }}
            />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}