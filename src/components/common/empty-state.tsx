"use client"
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  icon?: React.ReactNode | string
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export function EmptyState({
  icon = '📭',
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`text-center py-12 ${className}`}
    >
      <div className="glass-card p-8 max-w-md mx-auto">
        <div className="space-y-4">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 15 }}
            className="text-6xl mb-4"
          >
            {typeof icon === 'string' ? (
              <span>{icon}</span>
            ) : (
              <div className="flex justify-center">{icon}</div>
            )}
          </motion.div>

          {/* Content */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">{title}</h3>
            <p className="text-sm text-secondary">{description}</p>
          </div>

          {/* Action */}
          {action && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button onClick={action.onClick} className="mt-4">
                {action.label}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}