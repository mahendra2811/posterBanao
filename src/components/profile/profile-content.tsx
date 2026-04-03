"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { User, Building, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/hooks/use-auth'
import { PersonProfileForm } from './person-profile-form'
import { CompanyProfileForm } from './company-profile-form'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ProfileMode = 'person' | 'company'

export function ProfileContent() {
  const t = useTranslations('profile')
  const router = useRouter()
  const { profile, isLoading } = useProfile()

  const [activeTab, setActiveTab] = useState<ProfileMode>(
    profile?.user?.primary_mode || 'person'
  )

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-page/80 backdrop-blur-xl border-b border-surface">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-4">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.back()}
                className="text-secondary hover:text-primary"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </motion.div>

            <div>
              <h1 className="text-xl font-semibold text-primary">
                {t('title')}
              </h1>
              <p className="text-sm text-secondary">
                {t('subtitle')}
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mt-6">
            <div className="flex space-x-1 bg-surface/30 rounded-lg p-1">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('person')}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center",
                  activeTab === 'person'
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary hover:text-primary hover:bg-surface/50"
                )}
              >
                <User className="w-4 h-4" />
                <span>{t('tabs.person')}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('company')}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center",
                  activeTab === 'company'
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary hover:text-primary hover:bg-surface/50"
                )}
              >
                <Building className="w-4 h-4" />
                <span>{t('tabs.company')}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'person' ? (
            <PersonProfileForm profile={profile} />
          ) : (
            <CompanyProfileForm profile={profile} />
          )}
        </motion.div>
      </div>
    </div>
  )
}