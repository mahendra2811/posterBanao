# Naming Conventions — AI Banner

## Files & Folders
- Components: kebab-case.tsx (template-card.tsx, banner-selector.tsx)
- Hooks: camelCase.ts (useTemplates.ts, useAuth.ts)
- Stores: camelCase.ts (editorStore.ts, userStore.ts)
- Utils/Lib: camelCase.ts (templateEngine.ts, colorExtractor.ts)
- Types: camelCase.ts (template.ts, user.ts)
- Pages: page.tsx inside route folders (Next.js App Router convention)
- API routes: route.ts inside api folders

## Exports
- Components: Named export, PascalCase (export function TemplateCard)
- Hooks: Named export, camelCase (export function useTemplates)
- Stores: Named export, camelCase (export const useEditorStore)
- Types: Named export, PascalCase (export type Template)
- Constants: Named export, UPPER_SNAKE (export const FREE_DAILY_LIMIT = 5)

## Database
- Tables: snake_case plural (users, person_profiles, banner_designs)
- Columns: snake_case (user_id, created_at, download_count)
- Enums as text: lowercase (hindu, muslim, person, company)

## CSS / Tailwind
- Custom classes: kebab-case (glass-card, nav-item)
- CSS variables: kebab-case (--color-primary, --bg-surface)

## API
- Routes: kebab-case (/api/templates/trending)
- Query params: camelCase (profileMode, eventDate)
- Request/Response body: camelCase (userId, downloadCount)

## i18n Keys
- Dot notation: section.key (editor.changeBanner, home.recentlyUsed)
- Section names match feature areas (common, nav, home, templates, editor, share, profile, settings, onboarding)

## Git
- Branches: feature/description (feature/editor-canvas, fix/photo-upload)
- Commits: conventional commits (feat:, fix:, chore:, docs:)
