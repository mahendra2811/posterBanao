import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  rounded?: 'sm' | 'md' | 'lg' | 'xl'
  surface?: 'card' | 'surface'
}

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

const roundedClasses = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
}

export function GlassCard({
  children,
  className,
  padding = 'md',
  rounded = 'md',
  surface = 'card'
}: GlassCardProps) {
  const surfaceClass = surface === 'card' ? 'glass-card' : 'glass-surface'

  return (
    <div
      className={cn(
        surfaceClass,
        paddingClasses[padding],
        roundedClasses[rounded],
        className
      )}
    >
      {children}
    </div>
  )
}