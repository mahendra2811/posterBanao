"use client"

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import posthog from 'posthog-js'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/common/glass-card'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const t = useTranslations()
  const { isAuthenticated, signInWithGoogle, isSigningIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/dashboard')
    }
  }, [isAuthenticated, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue-900 via-brand-blue-800 to-brand-blue-700 dark:from-brand-blue-900 dark:via-brand-blue-800 dark:to-brand-blue-700 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <GlassCard className="text-center space-y-8">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="space-y-2"
          >
            <h1 className="text-3xl font-bold text-white">
              {t('common.appName')}
            </h1>
            <p className="text-brand-blue-100">
              {t('landing.heroTitle')} {t('landing.heroAccent')}
            </p>
          </motion.div>

          {/* Sign in form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-white">
                Sign in to create posters
              </h2>
              <p className="text-brand-blue-200 text-sm">
                Join thousands creating beautiful festival and event posters
              </p>
            </div>

            <Button
              onClick={() => {
                posthog.capture('sign_in_clicked', { provider: 'google' })
                signInWithGoogle()
              }}
              disabled={isSigningIn}
              className="w-full bg-white text-brand-blue-900 hover:bg-gray-100 font-medium py-6 text-lg"
              size="lg"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {isSigningIn ? t('common.loading') : t('common.signInWithGoogle')}
            </Button>

            <p className="text-brand-blue-300 text-xs">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </p>
          </motion.div>
        </GlassCard>

        {/* Features preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.3 }}
          className="mt-8 text-center"
        >
          <div className="flex justify-center space-x-8 text-white">
            <div className="text-center">
              <div className="text-2xl font-bold">{t('landing.stat1')}</div>
              <div className="text-sm text-brand-blue-200">{t('landing.stat1Label')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{t('landing.stat2')}</div>
              <div className="text-sm text-brand-blue-200">{t('landing.stat2Label')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{t('landing.stat3')}</div>
              <div className="text-sm text-brand-blue-200">{t('landing.stat3Label')}</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}