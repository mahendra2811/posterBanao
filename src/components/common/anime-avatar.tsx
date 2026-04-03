import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/utils'

interface AnimeAvatarProps {
  gender: 'male' | 'female' | 'neutral'
  size?: number
  className?: string
  fallbackName?: string
}

function MaleAvatar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="rounded-full"
    >
      {/* Background */}
      <circle cx="50" cy="50" r="50" fill="#E3F0FC" />

      {/* Face */}
      <circle cx="50" cy="45" r="25" fill="#FDBCB4" />

      {/* Hair */}
      <path
        d="M25 35 Q25 20 50 20 Q75 20 75 35 Q75 25 60 25 Q50 15 40 25 Q25 25 25 35"
        fill="#2B88F0"
      />

      {/* Eyes */}
      <circle cx="42" cy="40" r="3" fill="#1A2744" />
      <circle cx="58" cy="40" r="3" fill="#1A2744" />
      <circle cx="42" cy="39" r="1" fill="white" />
      <circle cx="58" cy="39" r="1" fill="white" />

      {/* Nose */}
      <line x1="50" y1="45" x2="50" y2="47" stroke="#E8A598" strokeWidth="1" />

      {/* Mouth */}
      <path d="M47 52 Q50 54 53 52" stroke="#E8A598" strokeWidth="1.5" fill="none" />

      {/* Shirt */}
      <rect x="35" y="75" width="30" height="25" fill="#5BA3F5" />
    </svg>
  )
}

function FemaleAvatar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="rounded-full"
    >
      {/* Background */}
      <circle cx="50" cy="50" r="50" fill="#FEF0DD" />

      {/* Face */}
      <circle cx="50" cy="45" r="25" fill="#FDBCB4" />

      {/* Hair */}
      <path
        d="M20 35 Q20 15 50 15 Q80 15 80 35 Q80 50 75 55 Q70 60 65 55 Q50 50 35 55 Q30 60 25 55 Q20 50 20 35"
        fill="#F5A54D"
      />

      {/* Eyes */}
      <circle cx="42" cy="40" r="3" fill="#1A2744" />
      <circle cx="58" cy="40" r="3" fill="#1A2744" />
      <circle cx="42" cy="39" r="1" fill="white" />
      <circle cx="58" cy="39" r="1" fill="white" />

      {/* Eyelashes */}
      <path d="M40 37 Q42 35 44 37" stroke="#1A2744" strokeWidth="1" fill="none" />
      <path d="M56 37 Q58 35 60 37" stroke="#1A2744" strokeWidth="1" fill="none" />

      {/* Nose */}
      <line x1="50" y1="45" x2="50" y2="47" stroke="#E8A598" strokeWidth="1" />

      {/* Mouth */}
      <path d="M47 52 Q50 54 53 52" stroke="#E8620A" strokeWidth="1.5" fill="none" />

      {/* Shirt */}
      <rect x="35" y="75" width="30" height="25" fill="#F28527" />
    </svg>
  )
}

function NeutralAvatar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="rounded-full"
    >
      {/* Background */}
      <circle cx="50" cy="50" r="50" fill="#E3F0FC" />

      {/* Face */}
      <circle cx="50" cy="45" r="25" fill="#FDBCB4" />

      {/* Hair */}
      <path
        d="M25 35 Q25 18 50 18 Q75 18 75 35 Q75 28 68 28 Q60 20 50 20 Q40 20 32 28 Q25 28 25 35"
        fill="#A855F7"
      />

      {/* Eyes */}
      <circle cx="42" cy="40" r="3" fill="#1A2744" />
      <circle cx="58" cy="40" r="3" fill="#1A2744" />
      <circle cx="42" cy="39" r="1" fill="white" />
      <circle cx="58" cy="39" r="1" fill="white" />

      {/* Nose */}
      <line x1="50" y1="45" x2="50" y2="47" stroke="#E8A598" strokeWidth="1" />

      {/* Mouth */}
      <path d="M47 52 Q50 54 53 52" stroke="#E8A598" strokeWidth="1.5" fill="none" />

      {/* Shirt */}
      <rect x="35" y="75" width="30" height="25" fill="#06B6D4" />
    </svg>
  )
}

export function AnimeAvatar({
  gender,
  size = 80,
  className,
  fallbackName
}: AnimeAvatarProps) {
  const renderAvatar = () => {
    switch (gender) {
      case 'male':
        return <MaleAvatar size={size} />
      case 'female':
        return <FemaleAvatar size={size} />
      default:
        return <NeutralAvatar size={size} />
    }
  }

  // Fallback to initials if SVG fails to render
  const fallbackInitials = fallbackName ? getInitials(fallbackName) : '?'

  return (
    <div className={cn("flex-shrink-0", className)}>
      <div
        style={{ width: size, height: size }}
        className="relative overflow-hidden rounded-full"
      >
        {renderAvatar()}

        {/* Fallback text (hidden when SVG renders correctly) */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-blue-400 to-brand-orange-400 text-white font-medium rounded-full opacity-0"
          style={{ fontSize: size * 0.4 }}
        >
          {fallbackInitials}
        </div>
      </div>
    </div>
  )
}