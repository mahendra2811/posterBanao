# MEGA-PROMPT 1: Project Setup & Complete Foundation

> **CRITICAL**: Read CLAUDE.md and design-brief.md COMPLETELY before executing.
> All decisions are FINAL. Do NOT ask any questions. Execute everything silently.
> This prompt creates the ENTIRE foundation. After completion, `npm run dev` must show a working themed app.

---

## OVERVIEW — What This Prompt Builds

1. Next.js 15 project (App Router, TypeScript, Tailwind v4)
2. ALL npm dependencies installed and configured
3. Tailwind config with glassmorphism theme (blue+orange, dark+light)
4. Google Fonts (Inter + Noto Sans Devanagari + JetBrains Mono)
5. ShadCN UI installed and customized to match theme
6. Supabase client setup (browser + server + middleware)
7. SQL migration files (all 9 tables with RLS)
8. Google Auth flow (Supabase Auth)
9. next-intl i18n with COMPLETE Hindi + English JSON files (every UI string)
10. Dark/Light theme provider with toggle
11. Complete TypeScript types (Template, User, Profile, Banner, Editor)
12. Zustand stores (editorStore, userStore, templateStore)
13. React Query provider + hook shells
14. Utility libraries (cn, supabase clients, constants)
15. Complete folder structure with all directories
16. Root layout with all providers wired up
17. Bottom tab navigation component with FAB
18. Skeleton/shimmer components
19. Glass card component
20. Anime avatar SVG placeholders (male, female, neutral)
21. Seed data script with 8 dummy templates (Unsplash images)
22. 5 dummy banner designs
23. 2 test user profiles
24. .env.example (already provided — copy it)
25. Landing page (minimal hero + 3 stats + CTA)
26. Auth pages (login + callback)
27. Onboarding page (4-step: Language → Religion → Profile Type → Details)
28. App layout shell with bottom nav (protected routes)
29. All page shells created (dashboard, templates, editor, share, profile, settings)

---

## STEP-BY-STEP EXECUTION

### STEP 1: Initialize Project

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-git
```

If the directory already has files (like CLAUDE.md, .env.example, etc.), work around them. Do NOT overwrite existing files.

### STEP 2: Install Dependencies

Run this EXACT command:

```bash
npm install @tanstack/react-query@5 zustand@4 framer-motion sonner react-easy-crop lucide-react fabric@6 @supabase/supabase-js @supabase/ssr next-intl clsx tailwind-merge class-variance-authority next-themes
```

Dev dependencies:
```bash
npm install -D @types/fabric
```

### STEP 3: Install ShadCN UI

```bash
npx shadcn@latest init
```

Choose: TypeScript, tailwind.config.ts, src/components/ui, CSS variables, zinc base.

Then install these components:
```bash
npx shadcn@latest add button input dialog dropdown-menu tabs badge skeleton label separator sheet scroll-area avatar card select switch textarea tooltip
```

### STEP 4: Tailwind Configuration

Create `tailwind.config.ts` with the COMPLETE color system from design-brief.md:

**Colors to define:**
- `brand-blue`: { 900: '#0A1628', 800: '#111D35', 700: '#1A2744', 500: '#1E6FD9', 400: '#2B88F0', 300: '#5BA3F5', 200: '#A8D1FA', 100: '#E3F0FC' }
- `brand-orange`: { 600: '#E8620A', 500: '#F28527', 400: '#F5A54D', 200: '#FCDBB0', 100: '#FEF0DD' }
- `surface`: { dark: '#111D35', light: '#FFFFFF' }
- `page`: { dark: '#0A1628', light: '#F5F7FA' }
- Semantic: success '#22C55E', warning '#F59E0B', error '#EF4444', info '#2B88F0'

**Font families:**
- sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif']
- mono: ['JetBrains Mono', 'monospace']

**Custom utilities to add via plugin or @layer:**
- `.glass-card` — responsive glass effect:
  - Dark: `bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-xl`
  - Light: `bg-white/55 border border-white/60 backdrop-blur-xl rounded-xl`
- `.glass-surface` — for larger surfaces (modals, sheets)
- `.text-gradient` — for branded gradient text

**Border radius tokens:**
- `rounded-card`: 12px
- `rounded-button`: 8px
- `rounded-modal`: 16px
- `rounded-pill`: 20px

### STEP 5: Global CSS

In `src/app/globals.css`, add:
- Google Fonts import: Inter (300-700), Noto Sans Devanagari (300-700), JetBrains Mono (400)
- CSS variables for dark/light mode colors
- Glass card CSS classes
- Shimmer animation keyframe
- Smooth scrolling
- Custom scrollbar styling (thin, subtle)
- Body background using CSS variable

### STEP 6: Root Layout (src/app/layout.tsx)

The root layout must wrap the entire app with these providers (in this order, outer to inner):
1. `<html>` with `suppressHydrationWarning` and locale from next-intl
2. `<body>` with Inter font class
3. `ThemeProvider` from next-themes (attribute="class", defaultTheme="dark", enableSystem)
4. `NextIntlClientProvider` with messages
5. `QueryClientProvider` from React Query
6. `Toaster` from Sonner (positioned top-center)

Include:
- Metadata: title "AI Banner — Create stunning posters in 30 seconds", description, viewport
- Open Graph tags
- Favicon

### STEP 7: next-intl Configuration

Create `src/i18n/config.ts`:
- Supported locales: ['en', 'hi']
- Default locale: 'en'

Create `src/i18n/request.ts`:
- getRequestConfig that reads locale from cookie or defaults to 'en'

Create `src/middleware.ts`:
- next-intl middleware for locale routing
- Also handle Supabase auth session refresh

Create COMPLETE translation files:

**`messages/en.json`** — Must contain ALL these sections with ALL keys:
- common (appName, loading, save, cancel, delete, edit, done, search, close, back, next, skip, getStarted, tryNowFree, login, logout, signInWithGoogle, or, continueWith)
- nav (home, templates, create, profile, settings)
- home (greeting, goodMorning, goodAfternoon, goodEvening, recentlyUsed, favorites, otherFestivals, createNow, upcomingEvents, newTemplates, viewAll, noFavorites, noRecent)
- templates (searchPlaceholder, all, political, business, daily, birthday, national, motivational, social, congratulations, condolence, welcome, farewell, other, filters, noResults, clearFilters, downloading, downloaded)
- religions (hindu, muslim, sikh, christian, jain, buddhist, all, hinduFestivals, muslimFestivals, sikhFestivals, christianFestivals, jainFestivals, buddhistFestivals)
- editor (person, company, name, designation, companyName, changePhoto, changeBanner, bannerColor, addTextLine, removeTextLine, download, share, greetingText, customText, autoMatch, chooseDesign, posterPreview, switchProfile, tapToEdit)
- share (posterReady, downloadedSuccess, shareWithWorld, whatsapp, instagram, facebook, copyLink, saveToGallery, createAnother, shareVia, copied)
- profile (myProfile, personDetails, companyDetails, editProfile, saveChanges, uploadPhoto, uploadLogo, removePhoto, removeLogo, phone, city, socialHandle, profileUpdated, photoUploaded, logoUploaded)
- settings (title, language, theme, religion, religionSubtitle, downloadHistory, favoritesManagement, deleteAccount, deleteConfirm, deleteWarning, about, privacyPolicy, termsOfService, dark, light, system, english, hindi, version, noHistory, clearHistory, religionChanged, languageChanged, themeChanged, accountDeleted)
- onboarding (step1Title, step1Subtitle, step2Title, step2Subtitle, step3Title, step3Subtitle, step4Title, step4Subtitle, person, personDesc, company, companyDesc, noPreference, canChangeLater, welcome, letsSetup, almostDone, allSet)
- download (limitReached, watermarkNotice, remaining, quotaReset, freeDownloads, perDay, downloading, downloadComplete, downloadFailed)
- errors (loginRequired, photoTooLarge, invalidFormat, networkError, somethingWrong, profileRequired, nameRequired, tryAgain, sessionExpired)
- landing (heroTitle, heroAccent, heroSubtitle, stat1, stat1Label, stat2, stat2Label, stat3, stat3Label, browseBelow, interactiveDemo, loginToDownload, features, howItWorks, step1, step1Desc, step2, step2Desc, step3, step3Desc)
- bannerThemes (golden, blue, red, green, white, dark, orange, pink, autoMatch)

**`messages/hi.json`** — COMPLETE Hindi translation of EVERY key above. Use natural Hindi, Hinglish for tech terms (Download, Login, WhatsApp keep in English). Examples:
- common.loading = "लोड हो रहा है..."
- common.save = "सेव करें"
- home.greeting = "{timeOfDay}"
- home.goodMorning = "सुप्रभात"
- onboarding.step1Title = "भाषा चुनें"
- editor.download = "डाउनलोड"
- download.remaining = "आज {count} डाउनलोड बाकी"

### STEP 8: Supabase Client Setup

Create `src/lib/supabase/client.ts`:
- Browser client using createBrowserClient from @supabase/ssr
- Uses NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY

Create `src/lib/supabase/server.ts`:
- Server client using createServerClient from @supabase/ssr
- Reads/writes cookies for auth session

Create `src/lib/supabase/middleware.ts`:
- Middleware helper that refreshes auth session on each request

### STEP 9: SQL Migration Files

Create ALL migration files in `supabase/migrations/`:

**001_create_users.sql**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE,
  name TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi')),
  religion TEXT NOT NULL DEFAULT 'all' CHECK (religion IN ('hindu', 'muslim', 'sikh', 'christian', 'jain', 'buddhist', 'all')),
  primary_mode TEXT NOT NULL DEFAULT 'person' CHECK (primary_mode IN ('person', 'company')),
  theme TEXT NOT NULL DEFAULT 'dark' CHECK (theme IN ('dark', 'light', 'system')),
  daily_downloads INT NOT NULL DEFAULT 0,
  last_download_date DATE,
  selected_banner_id TEXT,
  onboarding_completed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**002_create_person_profiles.sql**
```sql
CREATE TABLE person_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  designation TEXT,
  photo_url TEXT,
  phone TEXT,
  city TEXT,
  social_handle TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);
```

**003_create_company_profiles.sql**
```sql
CREATE TABLE company_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name TEXT,
  logo_url TEXT,
  phone TEXT,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);
```

**004_create_templates.sql**
```sql
CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  religion TEXT NOT NULL DEFAULT 'universal',
  event TEXT,
  event_date DATE,
  event_recurrence TEXT DEFAULT 'yearly',
  title_hi TEXT,
  title_en TEXT,
  thumbnail_url TEXT NOT NULL,
  template_json_path TEXT NOT NULL,
  orientation TEXT DEFAULT 'vertical' CHECK (orientation IN ('vertical', 'horizontal', 'square')),
  languages TEXT[] DEFAULT '{hi,en}',
  is_premium BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  download_count INT DEFAULT 0,
  view_count INT DEFAULT 0,
  sort_order INT DEFAULT 0,
  tags TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_templates_category ON templates(category);
CREATE INDEX idx_templates_religion ON templates(religion);
CREATE INDEX idx_templates_event ON templates(event);
CREATE INDEX idx_templates_event_date ON templates(event_date);
CREATE INDEX idx_templates_tags ON templates USING GIN(tags);
CREATE INDEX idx_templates_active ON templates(is_active);
```

**005_create_banner_designs.sql**
```sql
CREATE TABLE banner_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  height_percent INT NOT NULL DEFAULT 20,
  design_json JSONB NOT NULL,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**006_create_downloads.sql**
```sql
CREATE TABLE downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id),
  banner_id UUID REFERENCES banner_designs(id),
  profile_mode TEXT NOT NULL CHECK (profile_mode IN ('person', 'company')),
  had_watermark BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_downloads_user ON downloads(user_id);
CREATE INDEX idx_downloads_template ON downloads(template_id);
CREATE INDEX idx_downloads_created ON downloads(created_at DESC);
```

**007_create_favorites.sql**
```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, template_id)
);
CREATE INDEX idx_favorites_user ON favorites(user_id);
```

**008_create_analytics.sql**
```sql
CREATE TABLE shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id),
  platform TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE template_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  template_id UUID NOT NULL REFERENCES templates(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_views_template ON template_views(template_id);
```

**009_enable_rls.sql**
```sql
-- Enable RLS on all user-data tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE person_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_views ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users read own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "person_profiles_all" ON person_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "company_profiles_all" ON company_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "downloads_all" ON downloads FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "favorites_all" ON favorites FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "shares_all" ON shares FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "views_insert" ON template_views FOR INSERT WITH CHECK (true);
CREATE POLICY "views_read_own" ON template_views FOR SELECT USING (auth.uid() = user_id);

-- Templates and banners are public read
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE banner_designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "templates_public_read" ON templates FOR SELECT USING (true);
CREATE POLICY "banners_public_read" ON banner_designs FOR SELECT USING (true);
```

### STEP 10: TypeScript Types

Create `src/types/user.ts`:
```typescript
export type Religion = 'hindu' | 'muslim' | 'sikh' | 'christian' | 'jain' | 'buddhist' | 'all'
export type ProfileMode = 'person' | 'company'
export type ThemeMode = 'dark' | 'light' | 'system'
export type Language = 'en' | 'hi'

export interface User {
  id: string
  google_id: string
  email: string | null
  name: string
  language: Language
  religion: Religion
  primary_mode: ProfileMode
  theme: ThemeMode
  daily_downloads: number
  last_download_date: string | null
  selected_banner_id: string | null
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}

export interface PersonProfile {
  id: string
  user_id: string
  name: string
  designation: string | null
  photo_url: string | null
  phone: string | null
  city: string | null
  social_handle: string | null
}

export interface CompanyProfile {
  id: string
  user_id: string
  company_name: string | null
  logo_url: string | null
  phone: string | null
  city: string | null
}

export interface UserWithProfiles extends User {
  person_profile: PersonProfile | null
  company_profile: CompanyProfile | null
}
```

Create `src/types/template.ts`:
```typescript
export type TemplateCategory = 'hindu_festival' | 'muslim_festival' | 'sikh_festival' | 'christian_festival' | 'jain_festival' | 'buddhist_festival' | 'political' | 'business' | 'daily_greeting' | 'birthday' | 'anniversary' | 'national_day' | 'motivational' | 'social' | 'congratulations' | 'condolence' | 'welcome' | 'farewell'

export type TemplateOrientation = 'vertical' | 'horizontal' | 'square'

export interface TemplateMetadata {
  id: string
  slug: string
  category: TemplateCategory
  religion: string
  event: string | null
  event_date: string | null
  title_hi: string | null
  title_en: string | null
  thumbnail_url: string
  template_json_path: string
  orientation: TemplateOrientation
  languages: string[]
  is_premium: boolean
  download_count: number
  view_count: number
  tags: string[]
}

export interface TemplateLayer {
  id: string
  type: 'image' | 'text'
  src?: string
  content?: string | Record<string, string>
  position: { x: number; y: number }
  size?: { width: number; height: number }
  style?: {
    fontFamily?: string
    fontSize?: number
    color?: string
    textAlign?: string
    shadow?: { color: string; blur: number; offsetX: number; offsetY: number }
    maxWidth?: number
  }
  frame?: {
    type: 'circle' | 'rounded' | 'square'
    border?: { width: number; color: string }
  }
  zIndex: number
  locked?: boolean
  editable?: boolean
  optional?: boolean
  userEditable?: boolean
  allowReposition?: boolean
  allowZoom?: boolean
  anchor?: string
}

export interface TemplateJSON {
  id: string
  version: number
  metadata: {
    category: string
    religion: string
    event: string
    eventDate: string
    title: Record<string, string>
    tags: string[]
  }
  canvas: {
    width: number
    height: number
    orientation: TemplateOrientation
    backgroundColor: string
    supportedFormats: string[]
  }
  assets: Record<string, string>
  layers: TemplateLayer[]
  bannerArea: {
    y: number
    height: number
  }
}

export interface BannerDesign {
  id: string
  slug: string
  name: string
  thumbnail_url: string
  height_percent: number
  design_json: any
  sort_order: number
}

export type BannerColorTheme = 'golden' | 'blue' | 'red' | 'green' | 'white' | 'dark' | 'orange' | 'pink' | 'auto'

export const BANNER_THEMES: Record<BannerColorTheme, { from: string; to: string }> = {
  auto: { from: '#888888', to: '#AAAAAA' },
  golden: { from: '#D4A017', to: '#F5D76E' },
  blue: { from: '#1E6FD9', to: '#5BA3F5' },
  red: { from: '#DC2626', to: '#F87171' },
  green: { from: '#16A34A', to: '#4ADE80' },
  white: { from: '#F5F5F5', to: '#FFFFFF' },
  dark: { from: '#1A1A2E', to: '#16213E' },
  orange: { from: '#FF6B00', to: '#FF9A44' },
  pink: { from: '#FF136F', to: '#FF6B9D' },
}
```

Create `src/types/editor.ts`:
```typescript
import type { BannerColorTheme, BannerDesign, TemplateJSON } from './template'
import type { ProfileMode } from './user'

export interface EditorState {
  // Template
  template: TemplateJSON | null
  setTemplate: (t: TemplateJSON) => void

  // Profile mode
  profileMode: ProfileMode
  setProfileMode: (m: ProfileMode) => void

  // Editable fields
  name: string
  setName: (n: string) => void
  designation: string
  setDesignation: (d: string) => void
  companyName: string
  setCompanyName: (c: string) => void
  greetingText: string
  setGreetingText: (g: string) => void
  customTextLines: string[]
  addCustomTextLine: () => void
  updateCustomTextLine: (index: number, text: string) => void
  removeCustomTextLine: (index: number) => void

  // Photo
  photoUrl: string | null
  setPhotoUrl: (url: string | null) => void
  photoPosition: { x: number; y: number }
  setPhotoPosition: (p: { x: number; y: number }) => void
  photoZoom: number
  setPhotoZoom: (z: number) => void

  // Logo
  logoUrl: string | null
  setLogoUrl: (url: string | null) => void

  // Banner
  selectedBanner: BannerDesign | null
  setSelectedBanner: (b: BannerDesign) => void
  bannerColorTheme: BannerColorTheme
  setBannerColorTheme: (c: BannerColorTheme) => void

  // Actions
  reset: () => void
}

export interface ExportOptions {
  format: 'jpeg' | 'png'
  quality: number
  addWatermark: boolean
  addBrandCredit: boolean
}
```

### STEP 11: Zustand Stores

Create `src/stores/editor-store.ts` — implements EditorState interface above with create() from zustand. All setters use set(). reset() clears all to defaults.

Create `src/stores/user-store.ts`:
```typescript
// Stores: language, religion, theme, onboardingStep, isAuthenticated
// Persists language and theme to localStorage
// Hydrates from Supabase user record on auth
```

Create `src/stores/template-store.ts`:
```typescript
// Stores: activeCategory, searchQuery, filters, viewMode
// Used by template gallery for filter/search state
```

### STEP 12: Constants

Create `src/lib/constants.ts`:
```typescript
export const FREE_DAILY_LIMIT = 5
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const EXPORT_JPEG_QUALITY = 0.92
export const BRAND_CREDIT_TEXT = 'Made with AI Banner'
export const WATERMARK_TEXT = 'AI Banner'

export const RELIGION_OPTIONS = [
  { value: 'hindu', labelKey: 'religions.hindu' },
  { value: 'muslim', labelKey: 'religions.muslim' },
  { value: 'sikh', labelKey: 'religions.sikh' },
  { value: 'christian', labelKey: 'religions.christian' },
  { value: 'jain', labelKey: 'religions.jain' },
  { value: 'buddhist', labelKey: 'religions.buddhist' },
  { value: 'all', labelKey: 'religions.all' },
] as const

export const TEMPLATE_CATEGORIES = [
  'hindu_festival', 'muslim_festival', 'sikh_festival', 'christian_festival',
  'jain_festival', 'buddhist_festival', 'political', 'business',
  'daily_greeting', 'birthday', 'anniversary', 'national_day',
  'motivational', 'social', 'congratulations', 'condolence', 'welcome', 'farewell'
] as const

export const CATEGORY_RELIGION_MAP: Record<string, string> = {
  hindu_festival: 'hindu',
  muslim_festival: 'muslim',
  sikh_festival: 'sikh',
  christian_festival: 'christian',
  jain_festival: 'jain',
  buddhist_festival: 'buddhist',
}

// Categories shown to ALL users regardless of religion
export const UNIVERSAL_CATEGORIES = [
  'political', 'business', 'daily_greeting', 'birthday', 'anniversary',
  'national_day', 'motivational', 'social', 'congratulations', 'condolence',
  'welcome', 'farewell'
]
```

### STEP 13: Utility Functions

Create `src/lib/utils.ts`:
- cn() — clsx + tailwind-merge utility
- formatDate() — locale-aware date formatting
- getTimeOfDay() — returns 'morning'|'afternoon'|'evening' based on IST
- getInitials(name) — returns first 1-2 characters for avatar
- isReligionMatch(templateReligion, userReligion) — returns true if template should be shown
- slugify(text) — URL-safe slug generation

### STEP 14: Theme Provider

Create `src/components/providers/theme-provider.tsx`:
- Wraps next-themes ThemeProvider
- Attribute: "class"
- Default: "dark"
- Enable system detection

Create `src/components/providers/query-provider.tsx`:
- React Query QueryClientProvider
- Default options: staleTime 5min, gcTime 30min

Create `src/components/providers/index.tsx`:
- Combines all providers into one component

### STEP 15: Layout Components

Create `src/components/layout/bottom-nav.tsx`:
- 5-tab bottom navigation bar
- Items: Home (House icon), Templates (Grid icon), FAB (+), Profile (User icon), Settings (Settings icon)
- FAB: 56px circle, orange gradient, plus icon, elevated shadow
- Active state: blue icon + text
- Inactive: gray icon + text
- Glass background (backdrop-blur)
- Fixed to bottom of viewport
- Framer Motion: tap animation on items
- Uses next/link for navigation
- Highlights current route

Create `src/components/layout/header.tsx`:
- Simple header for pages that need it
- Back button (optional), title, right action (optional)
- Glass background

### STEP 16: Common Components

Create `src/components/common/skeleton-card.tsx`:
- Shimmer animation skeleton matching template card dimensions
- Uses Tailwind animate-pulse
- Configurable: width, height, rounded

Create `src/components/common/skeleton-grid.tsx`:
- Grid of skeleton cards (2-column default)
- Accepts count prop

Create `src/components/common/glass-card.tsx`:
- Reusable glass card component
- Props: className, children, padding, rounded
- Applies dark/light glass styles automatically

Create `src/components/common/anime-avatar.tsx`:
- SVG-based anime avatar component
- Props: gender ('male' | 'female' | 'neutral'), size, className
- Three SVG illustrations:
  - Male: Simple anime male face (blue hair tones, friendly expression)
  - Female: Simple anime female face (warm hair tones, friendly expression)
  - Neutral: Androgynous anime face (purple/teal tones)
- Clean, minimal SVG paths — NOT detailed illustrations
- Should look appealing and professional as poster placeholder
- Fallback text: initials in colored circle if SVGs fail

### STEP 17: Seed Data

Create `public/templates/data/` directory with these template JSON files:

**8 seed templates** (use Unsplash URLs for placeholder backgrounds):
1. `hanuman-jayanti-001.json` — Hindu festival, vertical 1080x1920
2. `good-morning-001.json` — Daily greeting, vertical 1080x1920
3. `birthday-wishes-001.json` — Birthday, square 1080x1080
4. `business-sale-001.json` — Business, vertical 1080x1920
5. `independence-day-001.json` — National, vertical 1080x1920
6. `political-leader-001.json` — Political, vertical 1080x1920
7. `eid-mubarak-001.json` — Muslim festival, vertical 1080x1920
8. `motivational-001.json` — Motivational quote, square 1080x1080

Each template must follow the TemplateJSON structure from types.
Use Unsplash Source URLs for backgrounds: `https://images.unsplash.com/photo-XXXXX?w=1080&h=1920&fit=crop`
Choose relevant Unsplash photos (festival lights, sunrise for morning, celebration, etc.)

Create `public/templates/data/index.json` — manifest listing all templates with metadata.

**5 seed banner designs** in `public/banners/data/`:
1. `minimal-001.json` — 10% height, name only centered
2. `standard-001.json` — 20% height, photo left + name + designation right
3. `bold-001.json` — 30% height, large centered photo + name + designation + phone
4. `business-001.json` — 20% height, logo left + company name + phone right
5. `full-001.json` — 40% height, photo + all details + logo, two-column

Create `public/banners/data/index.json` — manifest listing all banners.

Create `scripts/seed-templates.ts`:
- Reads template index.json and banner index.json
- Upserts metadata into Supabase templates and banner_designs tables
- Uses SUPABASE_SERVICE_ROLE_KEY for admin access
- Run with: `npx tsx scripts/seed-templates.ts`

### STEP 18: Auth Pages

Create `src/app/(auth)/login/page.tsx`:
- Centered glass card on gradient background
- AI Banner logo/name at top
- "Sign in to create posters" heading
- Google Sign-In button (uses Supabase auth.signInWithOAuth)
- Redirect to /onboarding if new user, /dashboard if returning
- Available in both languages

Create `src/app/(auth)/auth/callback/route.ts`:
- GET handler for Supabase OAuth callback
- Exchanges code for session
- Checks if user exists in users table
- If new: creates user record + empty person_profile + empty company_profile, redirects to /onboarding
- If existing + onboarding incomplete: redirects to /onboarding
- If existing + onboarding complete: redirects to /dashboard

### STEP 19: Onboarding Page

Create `src/app/(auth)/onboarding/page.tsx`:
- 4-step onboarding flow with Framer Motion AnimatePresence for transitions
- Progress dots at top (4 dots, filled = completed)
- Back button on steps 2-4

**Step 1: Language**
- Two large cards: English (En) and Hindi (हि)
- Selected card has blue border
- Saves to user.language and switches UI locale

**Step 2: Religion**
- Grid of 7 cards (one per religion option)
- Each card: icon/emoji + name in current language
- "No preference" option at bottom
- Subtitle: "We'll show you relevant festival templates"
- "You can change this later in settings"

**Step 3: Profile Type**
- Two large cards side by side:
  - Person: avatar icon, "Person", "For politicians, social workers, individuals"
  - Company: building icon, "Company", "For businesses, shops, firms"
- Sets user.primary_mode

**Step 4: Fill Details**
- Dynamic form based on selected profile type
- Person mode fields: Name* (required), Designation, Phone, City, Social Handle, Upload Photo button
- Company mode fields: Name* (always required), Company Name, Phone, City, Upload Logo button
- Photo upload: opens file picker, 5MB limit, shows react-easy-crop modal
- [Get Started] button — saves all data, marks onboarding_completed=true, redirects to /dashboard

### STEP 20: App Layout Shell

Create `src/app/(app)/layout.tsx`:
- Auth guard: redirect to /login if not authenticated
- Onboarding guard: redirect to /onboarding if onboarding_completed=false
- Includes BottomNav component
- Main content area with bottom padding for nav bar

### STEP 21: Page Shells (Empty But Routable)

Create these pages with minimal content (heading + "Coming in Prompt 2/3"):

- `src/app/(app)/dashboard/page.tsx` — "Home" with placeholder
- `src/app/(app)/templates/page.tsx` — "Templates" with placeholder
- `src/app/(app)/editor/[slug]/page.tsx` — "Editor" with placeholder
- `src/app/(app)/share/page.tsx` — "Share" with placeholder
- `src/app/(app)/profile/page.tsx` — "Profile" with placeholder
- `src/app/(app)/settings/page.tsx` — "Settings" with placeholder

Each page shell should:
- Use the correct layout
- Show the page title (translated via next-intl)
- Have proper metadata
- Be navigable from the bottom tabs

### STEP 22: Landing Page

Create `src/app/page.tsx` — The public landing page:

**Layout:**
- Full-screen gradient background (blue-900 to blue-700 dark, blue-100 to orange-100 light)
- Header: "AI Banner" text logo left, [Login] button right
- Hero section (centered):
  - "Create stunning posters" (large, white/dark text)
  - "in 30 seconds" (orange accent color, large)
  - "Festival greetings, political posters, business promotions. Free." (subtitle)
  - [Try now — free] button (orange gradient, large)
- 3 stat cards in a row:
  - "30s" — poster creation
  - "200+" — templates
  - "Free" — no watermark
- "Browse templates below — no login needed" text
- Placeholder section for template gallery (will be populated in Prompt 2)
  - Show 4-6 seed template thumbnail cards in a grid
  - Each card is clickable (navigates to /templates for now)
- Footer: "AI Banner" + Privacy + Terms links

All text uses i18n translation keys.
Framer Motion entrance animations on hero elements (stagger fade-up).
Responsive: stacks vertically on mobile, side-by-side hero on desktop.

### STEP 23: API Route Shells

Create these API routes with basic structure (full implementation in Prompt 2/3):

- `src/app/api/auth/callback/route.ts` — (already done in Step 18)
- `src/app/api/profile/route.ts` — GET: return user + profiles
- `src/app/api/profile/person/route.ts` — PUT: update person profile
- `src/app/api/profile/company/route.ts` — PUT: update company profile
- `src/app/api/profile/photo/route.ts` — POST: upload photo to Supabase Storage
- `src/app/api/profile/logo/route.ts` — POST: upload logo
- `src/app/api/settings/language/route.ts` — PUT: update language
- `src/app/api/settings/religion/route.ts` — PUT: update religion
- `src/app/api/settings/theme/route.ts` — PUT: update theme
- `src/app/api/settings/account/route.ts` — DELETE: delete account
- `src/app/api/templates/route.ts` — GET: list templates (paginated, filtered by religion)
- `src/app/api/templates/[slug]/route.ts` — GET: single template
- `src/app/api/templates/calendar/route.ts` — GET: upcoming events
- `src/app/api/templates/trending/route.ts` — GET: most downloaded
- `src/app/api/banners/route.ts` — GET: all banner designs
- `src/app/api/downloads/route.ts` — POST: track download + check quota
- `src/app/api/downloads/history/route.ts` — GET: download history
- `src/app/api/favorites/route.ts` — GET: list, POST: add
- `src/app/api/favorites/[templateId]/route.ts` — DELETE: remove
- `src/app/api/analytics/view/route.ts` — POST: track view
- `src/app/api/analytics/share/route.ts` — POST: track share

Each route should:
- Import createServerClient from supabase/server
- Have proper TypeScript types for request/response
- Return proper HTTP status codes
- Handle errors with try/catch
- Profile routes: implement full CRUD logic
- Settings routes: implement full update logic
- Templates route: implement full query with religion filtering
- Others: basic shell with TODO comment for Prompt 2/3

### STEP 24: React Query Hooks

Create hook shells in `src/hooks/`:

**useAuth.ts**: Hook that provides { user, isLoading, isAuthenticated, signIn, signOut }
**useProfile.ts**: Hook that provides { profile, personProfile, companyProfile, updatePerson, updateCompany, uploadPhoto, uploadLogo }
**useTemplates.ts**: Hook for fetching templates with filters (category, religion, search, pagination)
**useFavorites.ts**: Hook for { favorites, addFavorite, removeFavorite, isFavorite }
**useDownload.ts**: Hook for { downloadCount, canDownload, trackDownload, remaining }
**useBanners.ts**: Hook for fetching all banner designs

Each hook uses @tanstack/react-query with proper queryKey, queryFn, and mutation functions.

### STEP 25: Verify Everything Works

After completing ALL steps above, run:
```bash
npm run build
```

Fix any TypeScript errors. Then run:
```bash
npm run dev
```

Verify:
1. Landing page loads at / with correct theme and fonts
2. Dark/light mode toggle works
3. Login page loads at /login
4. Google Sign-In redirects properly (will fail without Supabase credentials — that's OK)
5. Onboarding page loads at /onboarding
6. All page shells are navigable
7. Bottom navigation shows on app pages
8. i18n works (switch locale in code to verify Hindi)
9. No TypeScript errors
10. No console errors

---

## COMPLETION CHECKLIST

After running this prompt, the following must be TRUE:

- [ ] `npm run dev` starts without errors
- [ ] Landing page renders with glassmorphism theme
- [ ] Dark and light mode both work
- [ ] Google Fonts load (Inter + Noto Sans Devanagari)
- [ ] All 9 SQL migration files exist in /supabase/migrations/
- [ ] All TypeScript types defined (User, Template, Editor, Banner)
- [ ] All Zustand stores created (editor, user, template)
- [ ] All React Query hooks have shells
- [ ] Complete en.json and hi.json with ALL translation keys
- [ ] 8 seed template JSONs in /public/templates/data/
- [ ] 5 seed banner JSONs in /public/banners/data/
- [ ] Seed script exists at scripts/seed-templates.ts
- [ ] Anime avatar component with 3 gender SVGs
- [ ] Login page with Google Sign-In button
- [ ] 4-step onboarding page (Language → Religion → Profile Type → Details)
- [ ] All page shells created and routable
- [ ] Bottom tab navigation with FAB
- [ ] All API route handlers created
- [ ] .env.example matches required variables
- [ ] `npm run build` completes without errors

---

## IMPORTANT NOTES

- Use EXACT color hex values from design-brief.md
- Every UI string MUST use translation key — zero hardcoded text
- Mobile-first: test at 375px width minimum
- Glassmorphism must work in BOTH dark and light modes
- Framer Motion on ALL transitions (pages, modals, tabs)
- Shimmer skeletons for ALL loading states
- Sonner toasts for ALL action feedback
- Follow ALL naming conventions from .claude/rules/naming-conventions.md
- Follow ALL code patterns from .claude/rules/code-style.md and component-patterns.md
