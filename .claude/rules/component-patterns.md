# Component Patterns — AI Banner

## Page Components (in /app)
- Use server components by default
- Fetch data server-side when possible
- Pass data to client components as props
- Wrap with Suspense + skeleton fallback

## Client Components Pattern
```tsx
"use client"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"

export function TemplateCard({ template }: { template: Template }) {
  const t = useTranslations("templates")
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass-card rounded-xl overflow-hidden"
    >
      {/* content */}
    </motion.div>
  )
}
```

## Glass Card Pattern
```tsx
// Dark mode
<div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-xl">

// Light mode
<div className="bg-white/55 border border-white/60 backdrop-blur-xl rounded-xl">

// Responsive (use Tailwind dark: variant)
<div className="bg-white/55 dark:bg-white/[0.06] border border-white/60 dark:border-white/10 backdrop-blur-xl rounded-xl">
```

## Skeleton Pattern
```tsx
function TemplateCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden animate-pulse">
      <div className="h-40 bg-gray-200 dark:bg-white/10" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-3/4" />
        <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-1/2" />
      </div>
    </div>
  )
}
```

## Form Pattern
- Use controlled inputs with Zustand store or local state
- Inline validation on blur
- Toast on submit success/failure
- Loading state on submit button

## Modal Pattern
- Framer Motion AnimatePresence
- Click outside to close
- Escape key to close
- Focus trap inside modal
- Scroll lock on body when open

## Bottom Sheet Pattern (Mobile)
- Framer Motion drag gesture
- Drag handle at top
- Snap points (closed, half, full)
- Used for: banner selector, filters on mobile
