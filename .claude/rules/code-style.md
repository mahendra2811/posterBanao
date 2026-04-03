# Code Style Rules — AI Banner

## TypeScript
- Strict mode always
- Use `type` over `interface` unless extending
- Explicit return types on exported functions
- No `any` — use `unknown` and narrow
- Prefer `const` assertions for literal types

## React / Next.js
- Functional components only (arrow functions)
- "use client" directive only when needed (state, effects, browser APIs)
- Server Components by default
- Colocate types with components
- Extract reusable logic into /hooks
- Extract reusable UI into /components/common

## Naming
- Files: kebab-case (template-card.tsx, use-templates.ts)
- Components: PascalCase (TemplateCard, BannerSelector)
- Hooks: camelCase with "use" prefix (useTemplates, useAuth)
- Stores: camelCase with "Store" suffix (editorStore, userStore)
- Types: PascalCase (Template, UserProfile, EditorState)
- Constants: UPPER_SNAKE_CASE (MAX_UPLOAD_SIZE, FREE_DAILY_LIMIT)
- Database columns: snake_case (user_id, created_at)
- API routes: kebab-case paths (/api/templates/trending)

## Styling
- Tailwind CSS v4 utility classes
- No inline styles unless dynamic values
- Use cn() utility for conditional classes (from shadcn)
- Mobile-first: base styles for mobile, md: for tablet, lg: for desktop
- Use CSS variables for theme colors (defined in tailwind config)
- Glassmorphism: use backdrop-blur-xl, bg-white/5 dark, bg-white/55 light

## State Management
- Zustand for client state (editor, UI preferences)
- React Query for server state (templates, profiles, favorites)
- URL search params for filter/search state (shareable URLs)
- No prop drilling beyond 2 levels — use store or context

## Error Handling
- Try-catch all async operations
- Sonner toast for user-facing errors
- Console.error for developer errors
- Inline validation messages for form fields
- Graceful fallbacks (skeleton if data loading, placeholder if image missing)

## i18n
- EVERY visible string uses useTranslations() from next-intl
- No hardcoded English or Hindi text in components
- Translation keys are dot-notation: "editor.changeBanner"
- Pluralization handled by next-intl when needed

## Performance
- Lazy load images with next/image (blur placeholder)
- Dynamic imports for heavy components (Fabric.js canvas)
- Debounce user input in editor (100-150ms)
- Memoize expensive computations (useMemo, useCallback)
- Virtualize long lists if needed (but shimmer skeleton first)
