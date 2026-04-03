"use client"
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'

export function FloatingActionButton() {
  const t = useTranslations('navigation')

  return (
    <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50">
      <Link href="/templates">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative group"
        >
          {/* Main FAB */}
          <div className="w-14 h-14 bg-gradient-to-br from-accent via-accent to-primary rounded-full shadow-lg flex items-center justify-center">
            <Plus className="w-6 h-6 text-white" />

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-primary opacity-30 blur-md group-hover:opacity-50 transition-opacity" />
          </div>

          {/* Sparkle animation */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -top-1 -right-1"
          >
            <Sparkles className="w-4 h-4 text-accent" />
          </motion.div>

          {/* Pulse ring */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-full border-2 border-accent"
          />

          {/* Tooltip */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {t('createPoster')}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/80" />
          </div>
        </motion.div>
      </Link>
    </div>
  )
}