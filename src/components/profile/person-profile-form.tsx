"use client"
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Camera, User, Trash2, Upload } from 'lucide-react'
import Image from 'next/image'
import { useProfile } from '@/hooks/use-auth'
import { UserProfile } from '@/types/user'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface PersonProfileFormProps {
  profile: UserProfile | undefined
}

export function PersonProfileForm({ profile }: PersonProfileFormProps) {
  const t = useTranslations('profile.person')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    updatePerson,
    uploadPhoto,
    deletePhoto,
    isUpdatingPerson,
    isUploadingPhoto,
    isDeletingPhoto,
  } = useProfile()

  // Form state
  const [formData, setFormData] = useState({
    name: profile?.person?.name || '',
    designation: profile?.person?.designation || '',
    phone: profile?.person?.phone || '',
    city: profile?.person?.city || '',
    social_handle: profile?.person?.social_handle || '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const photoUrl = profile?.person?.photo_url
  const displayName = formData.name || profile?.user?.email?.split('@')[0] || ''
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) {
      newErrors.name = t('errors.nameRequired')
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      await updatePerson(formData)
      setErrors({})
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      uploadPhoto(file)
    }
  }

  const handlePhotoDelete = () => {
    deletePhoto()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Photo Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary">{t('photo.title')}</h2>
          <p className="text-sm text-secondary">{t('photo.subtitle')}</p>

          <div className="flex items-start space-x-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-24 w-24 border-2 border-surface">
                <AvatarImage src={photoUrl} alt={displayName} />
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>

              {/* Camera overlay */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadingPhoto}
                className="absolute -bottom-1 -right-1 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Upload controls */}
            <div className="space-y-3 flex-1">
              <div className="flex space-x-3">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingPhoto}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isUploadingPhoto ? t('photo.uploading') : t('photo.upload')}</span>
                </Button>

                {photoUrl && (
                  <Button
                    onClick={handlePhotoDelete}
                    disabled={isDeletingPhoto}
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{isDeletingPhoto ? t('photo.removing') : t('photo.remove')}</span>
                  </Button>
                )}
              </div>

              <p className="text-xs text-secondary">
                {t('photo.requirements')}
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
      </motion.div>

      {/* Personal Details Form */}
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
            {/* Name - Required */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                {t('fields.name')} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder={t('placeholders.name')}
                className={cn(errors.name && "border-red-500")}
                required
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Designation */}
            <div className="space-y-2">
              <Label htmlFor="designation" className="text-sm font-medium">
                {t('fields.designation')}
              </Label>
              <Input
                id="designation"
                value={formData.designation}
                onChange={(e) => handleInputChange('designation', e.target.value)}
                placeholder={t('placeholders.designation')}
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                {t('fields.phone')}
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder={t('placeholders.phone')}
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm font-medium">
                {t('fields.city')}
              </Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder={t('placeholders.city')}
              />
            </div>

            {/* Social Handle */}
            <div className="space-y-2">
              <Label htmlFor="social_handle" className="text-sm font-medium">
                {t('fields.socialHandle')}
              </Label>
              <Input
                id="social_handle"
                value={formData.social_handle}
                onChange={(e) => handleInputChange('social_handle', e.target.value)}
                placeholder={t('placeholders.socialHandle')}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              disabled={isUpdatingPerson || !formData.name.trim()}
              className="min-w-24"
            >
              {isUpdatingPerson ? t('saving') : t('save')}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}