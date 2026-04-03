"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { AlertTriangle, X } from 'lucide-react'
import { useDeleteAccount } from '@/hooks/use-settings'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface DeleteAccountModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DeleteAccountModal({ isOpen, onClose }: DeleteAccountModalProps) {
  const t = useTranslations('settings.deleteAccount')
  const [confirmText, setConfirmText] = useState('')
  const deleteAccount = useDeleteAccount()

  const CONFIRMATION_TEXT = 'DELETE'
  const isConfirmed = confirmText.trim().toUpperCase() === CONFIRMATION_TEXT

  const handleDelete = async () => {
    if (!isConfirmed) return

    try {
      await deleteAccount.mutateAsync()
      onClose()
    } catch (error) {
      console.error('Failed to delete account:', error)
    }
  }

  const handleClose = () => {
    setConfirmText('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative glass-card p-6 max-w-md w-full mx-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-red-600">
                    {t('modal.title')}
                  </h2>
                  <p className="text-sm text-secondary">
                    {t('modal.subtitle')}
                  </p>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="p-1 hover:bg-surface/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-secondary" />
              </motion.button>
            </div>

            {/* Warning */}
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <h3 className="text-sm font-medium text-red-800 dark:text-red-200 mb-2">
                  {t('modal.warning.title')}
                </h3>
                <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                  <li>• {t('modal.warning.data')}</li>
                  <li>• {t('modal.warning.downloads')}</li>
                  <li>• {t('modal.warning.favorites')}</li>
                  <li>• {t('modal.warning.irreversible')}</li>
                </ul>
              </div>

              <p className="text-sm text-secondary">
                {t('modal.confirmation', { text: CONFIRMATION_TEXT })}
              </p>

              {/* Confirmation Input */}
              <div className="space-y-2">
                <Label htmlFor="confirm-delete" className="text-sm font-medium">
                  {t('modal.confirmLabel')}
                </Label>
                <Input
                  id="confirm-delete"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={CONFIRMATION_TEXT}
                  className="font-mono"
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleClose}
                disabled={deleteAccount.isPending}
                className="flex-1"
              >
                {t('modal.cancel')}
              </Button>

              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={!isConfirmed || deleteAccount.isPending}
                className="flex-1"
              >
                {deleteAccount.isPending ? t('modal.deleting') : t('modal.delete')}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}