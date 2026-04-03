"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { GlassCard } from '@/components/common/glass-card'
import { ArrowLeft, Check, Building, User } from 'lucide-react'
import { useUserStore } from '@/stores/user-store'
import { useAuth } from '@/hooks/useAuth'
import { RELIGION_OPTIONS } from '@/lib/constants'
import posthog from 'posthog-js'

const steps = [
  { id: 1, key: 'language' },
  { id: 2, key: 'religion' },
  { id: 3, key: 'profileType' },
  { id: 4, key: 'details' },
]

export default function OnboardingPage() {
  const t = useTranslations()
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const {
    onboardingStep,
    setOnboardingStep,
    onboardingData,
    updateOnboardingData,
  } = useUserStore()

  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login')
    }
  }, [isAuthenticated, router])

  const handleNext = () => {
    if (onboardingStep < 4) {
      const stepKeys = ['language', 'religion', 'profileType', 'details']
      posthog.capture('onboarding_step_completed', {
        step: onboardingStep,
        step_name: stepKeys[onboardingStep - 1],
      })
      setOnboardingStep(onboardingStep + 1)
    }
  }

  const handleBack = () => {
    if (onboardingStep > 1) {
      setOnboardingStep(onboardingStep - 1)
    }
  }

  const handleComplete = async () => {
    // TODO: Submit onboarding data to API
    setIsSubmitting(true)

    try {
      // This will be implemented in the API routes
      console.log('Submitting onboarding data:', onboardingData)

      posthog.capture('onboarding_completed', {
        language: onboardingData.language,
        religion: onboardingData.religion,
        profile_mode: onboardingData.profileMode,
        has_name: !!onboardingData.personData?.name?.trim(),
      })

      // For now, just redirect
      router.replace('/dashboard')
    } catch (error) {
      console.error('Error completing onboarding:', error)
      posthog.captureException(error instanceof Error ? error : new Error(String(error)))
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStep1 = () => (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">
          {t('onboarding.step1Title')}
        </h2>
        <p className="text-brand-blue-200">
          {t('onboarding.step1Subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { value: 'en', label: 'English' },
          { value: 'hi', label: 'हिंदी' },
        ].map((lang) => (
          <button
            key={lang.value}
            onClick={() => {
              updateOnboardingData({ language: lang.value as any })
              handleNext()
            }}
            className={`
              p-6 rounded-xl border-2 transition-all
              ${onboardingData.language === lang.value
                ? 'border-brand-blue-400 bg-brand-blue-400/20'
                : 'border-white/20 bg-white/5 hover:border-white/40'
              }
            `}
          >
            <div className="text-xl font-semibold text-white">
              {lang.label}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )

  const renderStep2 = () => (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">
          {t('onboarding.step2Title')}
        </h2>
        <p className="text-brand-blue-200">
          {t('onboarding.step2Subtitle')}
        </p>
        <p className="text-sm text-brand-blue-300">
          {t('onboarding.canChangeLater')}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {RELIGION_OPTIONS.map((religion) => (
          <button
            key={religion.value}
            onClick={() => {
              updateOnboardingData({ religion: religion.value as any })
            }}
            className={`
              p-4 rounded-xl border-2 transition-all text-left
              ${onboardingData.religion === religion.value
                ? 'border-brand-blue-400 bg-brand-blue-400/20'
                : 'border-white/20 bg-white/5 hover:border-white/40'
              }
            `}
          >
            <div className="text-white font-medium">
              {t(religion.labelKey)}
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('common.back')}
        </Button>
        <Button
          onClick={handleNext}
          disabled={!onboardingData.religion}
          className="bg-brand-orange-600 hover:bg-brand-orange-500"
        >
          {t('common.next')}
        </Button>
      </div>
    </motion.div>
  )

  const renderStep3 = () => (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">
          {t('onboarding.step3Title')}
        </h2>
        <p className="text-brand-blue-200">
          {t('onboarding.step3Subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          {
            value: 'person',
            icon: User,
            title: t('onboarding.person'),
            desc: t('onboarding.personDesc'),
          },
          {
            value: 'company',
            icon: Building,
            title: t('onboarding.company'),
            desc: t('onboarding.companyDesc'),
          },
        ].map((type) => {
          const Icon = type.icon
          return (
            <button
              key={type.value}
              onClick={() => {
                updateOnboardingData({ profileMode: type.value as any })
              }}
              className={`
                p-6 rounded-xl border-2 transition-all text-left
                ${onboardingData.profileMode === type.value
                  ? 'border-brand-blue-400 bg-brand-blue-400/20'
                  : 'border-white/20 bg-white/5 hover:border-white/40'
                }
              `}
            >
              <div className="flex items-start space-x-4">
                <Icon className="w-8 h-8 text-brand-blue-300 mt-1" />
                <div>
                  <div className="text-lg font-semibold text-white">
                    {type.title}
                  </div>
                  <div className="text-sm text-brand-blue-200 mt-1">
                    {type.desc}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('common.back')}
        </Button>
        <Button
          onClick={handleNext}
          disabled={!onboardingData.profileMode}
          className="bg-brand-orange-600 hover:bg-brand-orange-500"
        >
          {t('common.next')}
        </Button>
      </div>
    </motion.div>
  )

  const renderStep4 = () => (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">
          {t('onboarding.step4Title')}
        </h2>
        <p className="text-brand-blue-200">
          {t('onboarding.step4Subtitle')}
        </p>
      </div>

      <div className="space-y-6">
        {/* Name - required */}
        <div>
          <Label htmlFor="name" className="text-white">
            {t('editor.name')} *
          </Label>
          <Input
            id="name"
            value={onboardingData.personData?.name || ''}
            onChange={(e) => updateOnboardingData({
              personData: {
                name: e.target.value,
                ...onboardingData.personData,
              }
            })}
            className="mt-1"
            placeholder={user?.name || ''}
          />
        </div>

        {onboardingData.profileMode === 'person' ? (
          <>
            <div>
              <Label htmlFor="designation" className="text-white">
                {t('editor.designation')}
              </Label>
              <Input
                id="designation"
                value={onboardingData.personData?.designation || ''}
                onChange={(e) => updateOnboardingData({
                  personData: {
                    name: onboardingData.personData?.name || '',
                    ...onboardingData.personData,
                    designation: e.target.value,
                  }
                })}
                className="mt-1"
              />
            </div>
          </>
        ) : (
          <>
            <div>
              <Label htmlFor="company" className="text-white">
                {t('editor.companyName')}
              </Label>
              <Input
                id="company"
                value={onboardingData.companyData?.company_name || ''}
                onChange={(e) => updateOnboardingData({
                  companyData: {
                    ...onboardingData.companyData,
                    company_name: e.target.value,
                  }
                })}
                className="mt-1"
              />
            </div>
          </>
        )}

        <div>
          <Label htmlFor="phone" className="text-white">
            {t('profile.phone')}
          </Label>
          <Input
            id="phone"
            value={
              onboardingData.profileMode === 'person'
                ? onboardingData.personData?.phone || ''
                : onboardingData.companyData?.phone || ''
            }
            onChange={(e) => updateOnboardingData({
              [onboardingData.profileMode === 'person' ? 'personData' : 'companyData']: {
                ...(onboardingData.profileMode === 'person'
                  ? { name: '', ...onboardingData.personData }
                  : onboardingData.companyData),
                phone: e.target.value,
              }
            })}
            className="mt-1"
            placeholder="+91 9876543210"
          />
        </div>

        <div>
          <Label htmlFor="city" className="text-white">
            {t('profile.city')}
          </Label>
          <Input
            id="city"
            value={
              onboardingData.profileMode === 'person'
                ? onboardingData.personData?.city || ''
                : onboardingData.companyData?.city || ''
            }
            onChange={(e) => updateOnboardingData({
              [onboardingData.profileMode === 'person' ? 'personData' : 'companyData']: {
                ...(onboardingData.profileMode === 'person'
                  ? { name: '', ...onboardingData.personData }
                  : onboardingData.companyData),
                city: e.target.value,
              }
            })}
            className="mt-1"
          />
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('common.back')}
        </Button>
        <Button
          onClick={handleComplete}
          disabled={
            !onboardingData.personData?.name?.trim() || isSubmitting
          }
          className="bg-brand-orange-600 hover:bg-brand-orange-500"
        >
          {isSubmitting ? t('common.loading') : t('common.getStarted')}
        </Button>
      </div>
    </motion.div>
  )

  const renderCurrentStep = () => {
    switch (onboardingStep) {
      case 1:
        return renderStep1()
      case 2:
        return renderStep2()
      case 3:
        return renderStep3()
      case 4:
        return renderStep4()
      default:
        return renderStep1()
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue-900 via-brand-blue-800 to-brand-blue-700 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8 flex justify-center">
          <div className="flex space-x-3">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`
                  w-3 h-3 rounded-full transition-all
                  ${step.id <= onboardingStep
                    ? 'bg-brand-orange-600'
                    : 'bg-white/20'
                  }
                `}
              />
            ))}
          </div>
        </div>

        <GlassCard className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {renderCurrentStep()}
          </AnimatePresence>
        </GlassCard>
      </div>
    </div>
  )
}