"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { CheckCircle2, ArrowLeft, Plus } from 'lucide-react'
import { useTemplate } from '@/hooks/use-templates'
import { useDownloadQuota } from '@/hooks/use-downloads'
import { useQuickShare } from '@/hooks/use-analytics'
import { ShareGrid } from './share-grid'
import { PosterPreview } from './poster-preview'
import { Button } from '@/components/ui/button'

interface ShareContentProps {
  templateSlug: string
  downloadId?: string
}

export function ShareContent({ templateSlug, downloadId }: ShareContentProps) {
  const t = useTranslations('share')
  const router = useRouter()

  const { data: templateData, isLoading } = useTemplate(templateSlug)
  const { data: quotaData } = useDownloadQuota()
  const {
    shareToWhatsApp,
    shareToInstagram,
    shareToFacebook,
    copyImageLink,
    saveImage,
  } = useQuickShare()

  const template = templateData?.metadata
  const templateJson = templateData?.templateJson

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-lg font-medium text-primary">
            {t('templateNotFound')}
          </p>
          <Button onClick={() => router.push('/dashboard')}>
            {t('backToDashboard')}
          </Button>
        </div>
      </div>
    )
  }

  const handleShare = async (platform: string) => {
    const templateId = template.id

    switch (platform) {
      case 'whatsapp':
        await shareToWhatsApp(templateId, downloadId)
        break
      case 'instagram':
        await shareToInstagram(templateId, downloadId)
        break
      case 'facebook':
        await shareToFacebook(templateId, downloadId)
        break
      case 'copy':
        await copyImageLink(templateId, downloadId)
        break
      case 'save':
        // For save, we would need the actual image blob
        // This would be handled by the poster preview component
        await saveImage(templateId, downloadId)
        break
    }
  }

  const goBack = () => {
    router.back()
  }

  const createAnother = () => {
    router.push('/dashboard')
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
                onClick={goBack}
                className="text-secondary hover:text-primary"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </motion.div>

            <div className="flex-1">
              <h1 className="text-xl font-semibold text-primary">
                {t('title')}
              </h1>
              <p className="text-sm text-secondary">
                {t('subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-8 max-w-md mx-auto">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 15 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full"
          >
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </motion.div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-primary">
              {t('success.title')}
            </h2>
            <p className="text-sm text-secondary">
              {t('success.subtitle')}
            </p>
          </div>

          {/* Download quota info */}
          {quotaData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
            >
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {quotaData.remaining_downloads > 0
                  ? t('quota.remaining', { count: quotaData.remaining_downloads })
                  : t('quota.limitReached')
                }
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Poster Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PosterPreview
            template={template}
            templateJson={templateJson}
            onSaveImage={(blob) => saveImage(template.id, downloadId, blob)}
          />
        </motion.div>

        {/* Share Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold text-primary text-center">
            {t('shareTitle')}
          </h3>
          <ShareGrid onShare={handleShare} />
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <Button
            onClick={createAnother}
            className="w-full flex items-center justify-center space-x-2"
            size="lg"
          >
            <Plus className="w-5 h-5" />
            <span>{t('createAnother')}</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => router.push('/dashboard')}
            className="w-full"
          >
            {t('backToDashboard')}
          </Button>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="p-4 bg-accent/10 rounded-lg border border-accent/20"
        >
          <h4 className="text-sm font-medium text-accent mb-2">
            💡 {t('tips.title')}
          </h4>
          <ul className="text-sm text-secondary space-y-1">
            <li>• {t('tips.whatsapp')}</li>
            <li>• {t('tips.instagram')}</li>
            <li>• {t('tips.quality')}</li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}