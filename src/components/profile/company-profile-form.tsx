"use client"
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Upload, Trash2, Building } from 'lucide-react'
import Image from 'next/image'
import { useProfile } from '@/hooks/use-auth'
import { UserProfile } from '@/types/user'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface CompanyProfileFormProps {
  profile: UserProfile | undefined
}

export function CompanyProfileForm({ profile }: CompanyProfileFormProps) {
  const t = useTranslations('profile.company')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    updateCompany,
    uploadLogo,
    deleteLogo,
    isUpdatingCompany,
    isUploadingLogo,
    isDeletingLogo,
  } = useProfile()

  // Form state
  const [formData, setFormData] = useState({
    company_name: profile?.company?.company_name || '',
    phone: profile?.company?.phone || '',
    city: profile?.company?.city || '',
  })

  const logoUrl = profile?.company?.logo_url

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await updateCompany(formData)
    } catch (error) {
      console.error('Failed to update company profile:', error)
    }
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      uploadLogo(file)
    }
  }

  const handleLogoDelete = () => {
    deleteLogo()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Logo Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary">{t('logo.title')}</h2>
          <p className="text-sm text-secondary">{t('logo.subtitle')}</p>

          <div className="flex items-start space-x-6">
            {/* Logo Preview */}
            <div className="relative">
              <div className="h-24 w-24 border-2 border-surface rounded-lg bg-surface/30 flex items-center justify-center overflow-hidden">
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt="Company logo"
                    fill
                    className="object-contain p-2"
                  />
                ) : (
                  <div className="text-center">
                    <Building className="w-8 h-8 text-secondary mx-auto mb-1" />
                    <p className="text-xs text-secondary">{t('logo.noLogo')}</p>
                  </div>
                )}
              </div>

              {/* Upload overlay */}
              {!logoUrl && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingLogo}
                  className="absolute inset-0 bg-black/50 text-white rounded-lg opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <Upload className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            {/* Upload controls */}
            <div className="space-y-3 flex-1">
              <div className="flex space-x-3">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingLogo}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>
                    {isUploadingLogo
                      ? t('logo.uploading')
                      : logoUrl
                      ? t('logo.change')
                      : t('logo.upload')
                    }
                  </span>
                </Button>

                {logoUrl && (
                  <Button
                    onClick={handleLogoDelete}
                    disabled={isDeletingLogo}
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{isDeletingLogo ? t('logo.removing') : t('logo.remove')}</span>
                  </Button>
                )}
              </div>

              <p className="text-xs text-secondary">
                {t('logo.requirements')}
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleLogoUpload}
            className="hidden"
          />
        </div>
      </motion.div>

      {/* Company Details Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <form onSubmit={handleSubmit} className="glass-card p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-primary mb-1">
              {t('details.title')}
            </h2>
            <p className="text-sm text-secondary">
              {t('details.subtitle')}
            </p>
          </div>

          <div className="grid gap-6">
            {/* Company Name */}
            <div className="space-y-2">
              <Label htmlFor="company_name" className="text-sm font-medium">
                {t('fields.companyName')}
              </Label>
              <Input
                id="company_name"
                value={formData.company_name}
                onChange={(e) => handleInputChange('company_name', e.target.value)}
                placeholder={t('placeholders.companyName')}
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="company_phone" className="text-sm font-medium">
                {t('fields.phone')}
              </Label>
              <Input
                id="company_phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder={t('placeholders.phone')}
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="company_city" className="text-sm font-medium">
                {t('fields.city')}
              </Label>
              <Input
                id="company_city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder={t('placeholders.city')}
              />
            </div>
          </div>

          {/* Info box */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              💡 {t('tips.companyProfile')}
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              disabled={isUpdatingCompany}
              className="min-w-24"
            >
              {isUpdatingCompany ? t('saving') : t('save')}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}