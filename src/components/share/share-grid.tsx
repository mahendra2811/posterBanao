"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { MessageCircle, Instagram, Facebook, Copy, Download } from 'lucide-react'

interface ShareGridProps {
  onShare: (platform: string) => void
}

const SHARE_OPTIONS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: MessageCircle,
    color: 'bg-green-500',
    textColor: 'text-white',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    color: 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500',
    textColor: 'text-white',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: Facebook,
    color: 'bg-blue-600',
    textColor: 'text-white',
  },
  {
    id: 'copy',
    name: 'Copy Link',
    icon: Copy,
    color: 'bg-gray-500 dark:bg-gray-600',
    textColor: 'text-white',
  },
  {
    id: 'save',
    name: 'Save Image',
    icon: Download,
    color: 'bg-primary',
    textColor: 'text-white',
  },
] as const

export function ShareGrid({ onShare }: ShareGridProps) {
  const t = useTranslations('share.platforms')

  return (
    <div className="grid grid-cols-2 gap-4">
      {SHARE_OPTIONS.map((option, index) => {
        const IconComponent = option.icon

        return (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onShare(option.id)}
            className="group glass-card p-6 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3">
              {/* Icon */}
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${option.color}
                group-hover:scale-110 transition-transform duration-200
              `}>
                <IconComponent className={`w-6 h-6 ${option.textColor}`} />
              </div>

              {/* Label */}
              <div className="text-center">
                <p className="text-sm font-medium text-primary">
                  {t(option.id)}
                </p>
                <p className="text-xs text-secondary mt-0.5">
                  {t(`${option.id}Description`)}
                </p>
              </div>
            </div>

            {/* Hover effect */}
            <div className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </motion.button>
        )
      })}
    </div>
  )
}