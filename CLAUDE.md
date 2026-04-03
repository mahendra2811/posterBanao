# AI Banner — Complete Project Intelligence File

> **This file is the SINGLE SOURCE OF TRUTH for the AI Banner project.**
> Claude Code reads this at the start of every session.
> It contains ALL product decisions, technical choices, design specs, and business context.
> DO NOT modify unless a product decision explicitly changes.
> Generated from 66+ decisions across a deep product planning session.

---

## TABLE OF CONTENTS

1. Project Identity & Vision
2. Market Context & Competition
3. Target Users
4. Core Product Concept (Two-Part Poster System)
5. Dual Profile Mode
6. Religion-Based Personalization
7. Tech Stack (Complete)
8. Design System (Colors, Typography, Glassmorphism)
9. Authentication & Onboarding
10. Page & Screen Structure (Every Page Detailed)
11. Template System Architecture
12. Event Calendar & Template Categories
13. Editor Features & Behavior
14. Download, Watermark & Sharing System
15. Database Schema
16. API Endpoints
17. i18n (Internationalization)
18. File & Folder Structure
19. Deployment & Infrastructure
20. Analytics & Tracking
21. Phase Roadmap
22. All 66 Decisions Reference Table
23. Critical Reminders for Claude Code

---

## 1. PROJECT IDENTITY & VISION

- **Working Name**: AI Banner (final name TBD — code uses "ai-banner" everywhere)
- **Domain**: TBD (use placeholder `aibanner.example.com` in code)
- **Tagline**: "Create stunning event posters in 30 seconds"
- **One-liner**: India-first web app for event-based poster generation targeting politicians, small business owners, and social workers
- **Primary Market**: India (Hindi + English from Day 1, regional languages later)
- **Current Phase**: Phase 1 — MVP (Web only)
- **Build Method**: Claude Code autonomous mode (--dangerously-skip-permissions)
- **Build Timeline**: 3 days (full-time, 8+ hours/day)
- **Developer**: Solo developer — senior frontend developer, strong React/Next.js, uses Claude Code extensively

### Why This Product Will Work

- 63M+ MSMEs in India without digital marketing capability
- 3.1M+ elected representatives + 5-10M active party workers creating daily WhatsApp content
- 532M+ WhatsApp users in India (38 min/day) — festival greeting sharing is a cultural norm
- 660M+ smartphones with growing tier-2/3 adoption
- 60+ major Hindu festivals/year alone + Muslim/Sikh/Christian festivals + political events = constant demand
- Existing apps (Brands.live 8.5M downloads, Festival Post 5M+) validated the market but all suffer from watermarks, ad overload, poor UX
- Indian poster maker market: 50M+ combined downloads, fragmented, no dominant player

---

## 2. MARKET CONTEXT & COMPETITION

### Competitors Analyzed

| App | Downloads | Rating | Key Issues |
|-----|-----------|--------|------------|
| Brands.live | 8.5M | ~4.2 | Watermarks, Rs499/quarter |
| Festival Post | 5M+ | 4.3 | Poor quality, crashes |
| AdBanao | 3.8M | 4.4 | 21 permissions, unencrypted data |
| DigitalPost | 2.4M | 4.4 | Rs5000/year expensive |
| BrandFlex | 1.5M+ | 4.5 | Limited templates |
| RajNeta | 500K+ | 4.5 | Political only |

### Our Differentiators
1. No watermarks on basic templates (brand credit only)
2. Zero ads forever
3. Browse without login
4. Web-first (no install needed)
5. Religion-based personalization (NO competitor does this)
6. Two-part poster system (unique)
7. Dual profile mode (Person + Company)
8. Auto color-matching banner
9. WhatsApp-first sharing

---

## 3. TARGET USERS

| Segment | Who | Usage | Key Need |
|---------|-----|-------|----------|
| Local Politicians | Ward members, booth workers, panchayat leaders | 3-5/week | WhatsApp branding, festival wishes, leader birthdays |
| Small Business | Kirana shops, factories, service providers | 1-3/week | Festival greetings with logo, offers, promotions |
| Social Workers | NGO members, community organizers | 2-4/week | Event announcements, awareness campaigns |
| Students/Professionals | College students, teachers, CAs | 2-4/month | College events, professional greetings |

---

## 4. CORE PRODUCT CONCEPT — TWO-PART POSTER SYSTEM

CRITICAL ARCHITECTURE — Every poster = Main Area + Bottom Banner

```
+-----------------------------------+
|                                   |
|        MAIN POSTER AREA           |
|    (Event/Festival graphic)       |
|    - Selected from gallery        |
|    - Changes per event            |
|    - Editable greeting text       |
|    - User photo with frame        |
|                                   |
+-----------------------------------+
|   BOTTOM BANNER STRIP             |
|   (User branding - MANDATORY)     |
|   30 universal banner designs     |
|   Variable height (10-40%)        |
|   Person: Photo+Name+Designation  |
|   Company: Logo+Company Name      |
|   Auto color-match + manual       |
+-----------------------------------+
```

### Bottom Banner Rules
- MANDATORY on every poster (minimum = just name)
- 30 universal designs (work with any poster)
- Variable height per design (10% to 40%)
- Persists across posters (default = last selected)
- Changeable per poster via grid modal
- Auto color-match: extracts dominant color from main poster, falls back to category
- Manual override: 8 pre-defined color themes

### Banner Color Themes
| Theme | Gradient |
|-------|----------|
| Golden | #D4A017 to #F5D76E |
| Blue | #1E6FD9 to #5BA3F5 |
| Red | #DC2626 to #F87171 |
| Green | #16A34A to #4ADE80 |
| White | #F5F5F5 to #FFFFFF |
| Dark | #1A1A2E to #16213E |
| Orange | #FF6B00 to #FF9A44 |
| Pink | #FF136F to #FF6B9D |

---

## 5. DUAL PROFILE MODE

Every user has TWO profiles from Day 1:

### Person Profile
- Photo: Optional (anime avatar if missing)
- Name: REQUIRED (only required field)
- Designation: Optional
- Phone: Optional
- City: Optional
- Social Handle: Optional

### Company Profile
- Company Name: Optional
- Logo: Optional
- Phone: Optional
- City: Optional

### Anime Avatar (No Photo)
- Male/female based on name data
- Gender-neutral if unknown
- Clean anime illustration style
- NOT generic silhouette

### Switching
- Selected during onboarding
- Toggle in editor (Person/Company tabs)
- Each mode populates bottom banner differently

---

## 6. RELIGION-BASED PERSONALIZATION

### Onboarding Step 2 Options
Hindu, Muslim, Sikh, Christian, Jain, Buddhist, No preference (show all)

### Feed Logic
- User religion festivals: shown prominently at top
- Universal categories: shown to ALL users
- Other religions: collapsed "Other festivals" section at bottom
- "No preference" users see everything

### Database
- users.religion: ENUM('hindu','muslim','sikh','christian','jain','buddhist','all')
- templates.religion: same + 'universal'
- Query: WHERE religion = user.religion OR religion = 'universal'

### Changeable
- Anytime in settings, instant feed update

---

## 7. TECH STACK (LOCKED)

### Frontend
| Package | Purpose |
|---------|---------|
| next 15.x | App Router, SSR, API routes |
| typescript 5.x | Type safety |
| tailwindcss 4.x | Utility CSS |
| fabric 6.x | Client-side poster canvas rendering |
| @shadcn/ui | UI components |
| zustand 4.x | Client state (editor, user prefs) |
| @tanstack/react-query 5.x | Server state (templates, profiles) |
| framer-motion | All animations |
| next-intl | Hindi + English i18n |
| sonner | Toast notifications |
| react-easy-crop | Photo crop |
| lucide-react | Icons |

### Backend
| Service | Purpose | Tier |
|---------|---------|------|
| Supabase | PostgreSQL + Auth + Storage | Free |
| Vercel | Hosting | Free |
| PostHog/Mixpanel | Analytics | Free |

### Fonts (Google Fonts CDN)
- English: Inter
- Hindi: Noto Sans Devanagari
- Mono: JetBrains Mono

### Storage
- Template assets: /public/templates/ (Vercel CDN)
- Template metadata: Supabase DB
- User photos/logos: Supabase Storage (5MB max)

---

## 8. DESIGN SYSTEM

### Glassmorphism (Clean + Accessible)
Not heavy blur/neon. Semi-transparent cards over subtle gradients. Simple for non-tech Indian users.

### Colors: Blue + Orange

Primary Blue: #0A1628(bg) #111D35(surface) #1A2744(elevated) #1E6FD9(primary) #2B88F0(hover) #5BA3F5(light) #A8D1FA(lighter) #E3F0FC(lightest)

Accent Orange: #E8620A(primary) #F28527(hover) #F5A54D(light) #FCDBB0(lighter) #FEF0DD(lightest)

### Dark Mode
- Page: #0A1628, Surface: #111D35, Elevated: #1A2744
- Glass: rgba(255,255,255,0.06) bg, rgba(255,255,255,0.1) border, blur(12px)
- Text: #E8E8ED primary, #9CA3B4 secondary, #5A6478 hint

### Light Mode
- Page: #F5F7FA, Surface: #FFFFFF
- Glass: rgba(255,255,255,0.55) bg, rgba(255,255,255,0.6) border, blur(12px)
- Text: #1A2744 primary, #5A6478 secondary, #9CA3B4 hint

### Semantic: Success #22C55E, Warning #F59E0B, Error #EF4444, Info #2B88F0

### Typography
- Headings: Inter/Noto Sans Devanagari weight 600
- Body: weight 400
- Scale: 12/14/16/18/20/24/30/36px

### Components
- Cards: 12px radius, glass effect
- Buttons: 8px radius
- Avatars: 50% circle
- Modals: 16px radius
- Tags/Chips: 20px pill
- FAB: 50% circle, orange gradient

### Animations (Framer Motion)
- Page transitions: fade + slide up 300ms
- Modal: scale from 0.95 + fade 200ms
- Card hover: scale 1.02 200ms
- Button press: scale 0.97 100ms
- Skeletons: shimmer pulse 1500ms loop

### Loading: Shimmer skeletons EVERYWHERE (no spinners)
### Errors: Toasts (Sonner) for actions + inline for forms

---

## 9. AUTHENTICATION & ONBOARDING

### Auth: Google Sign-In only (Supabase Auth)
- No phone OTP in Phase 1
- Login wall: ONLY at download. Browse/preview without login.

### Onboarding (4 Steps after Google Sign-In)

1. Language: English / Hindi
2. Religion: Hindu/Muslim/Sikh/Christian/Jain/Buddhist/No preference
3. Profile Type: Person / Company (both created, picks default)
4. Fill Details: Name* (required), Designation, Photo, Logo, Phone, City, Social (all optional)

- Progress dots at top
- Back button on steps 2-4
- Skip available on steps 3-4
- Hindi and English input both supported

---

## 10. PAGE & SCREEN STRUCTURE

### Navigation: Bottom tab bar
[Home] [Templates] [+ FAB] [Profile] [Settings]
- FAB: Orange gradient circle, centered
- Active: Blue, Inactive: Gray

### LANDING PAGE (/) — Public
- Header: Logo + Login button
- Hero: "Create stunning posters in 30 seconds" + orange CTA
- Interactive demo: pick template, see preview with dummy data
- 3 stats: 30s / 200+ templates / Free
- Browsable template gallery (no login)
- Download triggers login modal

### HOME (/dashboard) — Auth required
- Greeting + avatar header
- Hero event banner (nearest upcoming, religion-aware)
- Recently Used row (horizontal scroll)
- Favorites row (horizontal scroll)
- Religion festival rows (Instagram-style)
- Universal category rows
- Other festivals (collapsed)

### TEMPLATE GALLERY (/templates) — Browsable without login
- Search bar (event name, category, keyword)
- Category chips (horizontal scroll)
- Sidebar filter panel (e-commerce style, religion-aware)
- 2-column grid + Instagram-style category rows
- Lazy loading with shimmer skeletons

### POSTER EDITOR (/editor/[slug]) — Auth required
- Split view: Canvas 60% top, Controls 40% bottom
- Canvas: real-time live preview, Fabric.js
- Controls:
  - Person/Company toggle
  - Name, Designation fields (pre-filled, editable)
  - Greeting text (fully editable)
  - [+ Add text line] for custom text
  - [Change Photo] with full position/zoom
  - [Change Banner] opens grid modal (30 banners)
  - Color theme circles (8 themes)
  - [Download] + [Share] buttons

### BANNER MODAL
- Full screen mobile, center modal desktop
- 3-column grid of 30 banner thumbnails
- Shows preview with user's actual data
- Selected has blue border
- Tap to select and close

### SHARE SCREEN (/share)
- Poster preview
- "Downloaded successfully!" green confirmation
- 2x2 share grid: WhatsApp, Instagram, Facebook, Copy
- Direct image sharing
- "Create another poster" CTA

### PROFILE (/profile)
- Person/Company tabs
- Avatar + name display
- All fields editable inline
- Change photo / Upload logo
- Save changes button

### SETTINGS (/settings)
- Language toggle
- Theme toggle (dark/light)
- Religion dropdown (changeable)
- Download history
- Favorites management
- Logout (red)
- Delete account (red, confirmation modal)
- About / Privacy / Terms

---

## 11. TEMPLATE SYSTEM

### Storage: Dual
- Static JSON: /public/templates/data/*.json (Fabric.js reads directly)
- Supabase DB: metadata for search/filter/analytics

### Template JSON Structure
```json
{
  "id": "event_001",
  "metadata": {
    "category": "hindu_festival",
    "religion": "hindu",
    "event": "hanuman_jayanti",
    "eventDate": "2026-04-02",
    "title": { "hi": "हनुमान जयंती", "en": "Hanuman Jayanti" },
    "tags": ["hanuman", "hindu"]
  },
  "canvas": { "width": 1080, "height": 1920, "orientation": "vertical" },
  "assets": { "background": "/templates/images/hanuman/bg.jpg" },
  "layers": [
    { "id": "bg", "type": "image", "src": "@assets/background", "zIndex": 0, "locked": true },
    { "id": "greeting", "type": "text", "content": {"hi":"...","en":"..."}, "editable": true, "zIndex": 5 },
    { "id": "user_photo", "type": "image", "src": "{{profile.photo}}", "zIndex": 10, "allowReposition": true },
    { "id": "user_name", "type": "text", "content": "{{profile.name}}", "zIndex": 11, "editable": true },
    { "id": "user_designation", "type": "text", "content": "{{profile.designation}}", "zIndex": 12, "optional": true }
  ],
  "bannerArea": { "y": 1580, "height": 340 }
}
```

### Variables: {{profile.name}}, {{profile.designation}}, {{profile.photo}}, {{profile.logo}}, {{profile.company}}, {{profile.phone}}, {{profile.city}}, {{profile.mode}}

### Output: Native size, center-crop for derived. Vertical->vertical, Horizontal->horizontal, Square->both. JPEG 0.92 quality. <1MB target.

---

## 12. EVENT CALENDAR

### April 2026
- Apr 2: Hanuman Jayanti (Hindu, 20 templates)
- Apr 3: Good Friday (Christian, 5)
- Apr 5: Easter (Christian, 5)
- Apr 10: Mahavir Jayanti (Jain, 5)
- Apr 14: Baisakhi (Sikh, 10), Tamil New Year (5), Vishu (5), Ambedkar Jayanti (10)
- Apr 15: Bengali New Year (5), Bohag Bihu (3)
- Apr 19: Akshaya Tritiya (Hindu, 10)
- Apr 22: Earth Day (3)

### May 2026
- May 1: Buddha Purnima (Buddhist, 10), Labour Day (5), Maharashtra/Gujarat Day (5)
- May 10: Mother's Day (10)
- May 16: Vat Savitri / Shani Jayanti (Hindu, 5)
- May 25: Ganga Dussehra (Hindu, 5)
- May 27: Eid al-Adha (Muslim, 15)

### June 2026
- Jun 5: World Environment Day (5)
- Jun 17: Islamic New Year (Muslim, 5), Maharana Pratap Jayanti (5)
- Jun 21: Yoga Day (5), Father's Day (10)
- Jun 25: Nirjala Ekadashi (Hindu, 5)

### Political Leaders: All major PM birthdays, leader jayantis included

### Universal (Anytime): Good Morning 30+, Good Night 15+, Good Evening 10+, Birthday 20, Anniversary 10, Business 30, Congratulations 10, Thank You 10, Motivational 20, Political Generic 30, Social Awareness 15, Condolence 10, Welcome 10, Farewell 5

### Seed Data: 5-10 templates with Unsplash images + 2 profiles + 5 banners

---

## 13. EDITOR FEATURES

- Canvas: Fabric.js, client-side, zero server cost
- Preview: Real-time (updates on every keystroke, debounced 100-150ms)
- Greeting text: FULLY editable
- Custom text: User can add ANY extra text lines
- Photo: 5MB max, react-easy-crop, full position/zoom in frame
- Avatar: Anime style when no photo
- Auto color-match: dominant color extraction -> category fallback -> manual override

---

## 14. DOWNLOAD & SHARING

- 5 free downloads/day (resets midnight IST)
- After limit: download WITH watermark ("AI Banner" diagonal, semi-transparent)
- Brand credit: "Made with AI Banner" bottom-right, ALL posters, always
- Share: WhatsApp + Instagram + Facebook + Copy + Save (direct image, no links)
- Export: JPEG 0.92, native resolution, <1MB

---

## 15. DATABASE (Supabase PostgreSQL)

Tables: users, person_profiles, company_profiles, templates, banner_designs, downloads, favorites, shares, template_views

All with RLS enabled. Migration files in /supabase/migrations/

Key fields:
- users: google_id, language, religion, primary_mode, theme, daily_downloads, selected_banner_id
- templates: slug, category, religion, event, event_date, template_json_path, orientation, tags[]

---

## 16. API (Next.js Route Handlers)

AUTH: /api/auth/callback, /api/auth/logout
PROFILE: /api/profile (GET), /api/profile/person (PUT), /api/profile/company (PUT), /api/profile/photo (POST), /api/profile/logo (POST)
SETTINGS: /api/settings/language, /api/settings/religion, /api/settings/theme, /api/settings/account (DELETE)
TEMPLATES: /api/templates (GET, paginated/filtered), /api/templates/[slug], /api/templates/calendar, /api/templates/trending
BANNERS: /api/banners (GET)
DOWNLOADS: /api/downloads (POST - track+quota), /api/downloads/history (GET)
FAVORITES: /api/favorites (POST/DELETE/GET)
ANALYTICS: /api/analytics/view, /api/analytics/share

---

## 17. i18n (next-intl)

- Locales: en, hi
- Files: /messages/en.json, /messages/hi.json
- EVERY UI string uses translation key (zero hardcoded text)
- Complete translations for: common, nav, home, templates, editor, share, profile, settings, onboarding, religions, download, errors, landing
- Hindi: natural Hindi, Hinglish for tech terms

---

## 18. FOLDER STRUCTURE

```
ai-banner/
  .claude/ (CLAUDE.md, settings, rules, commands)
  .env.example, .env.local
  README.md, package.json, tsconfig.json, next.config.ts, tailwind.config.ts
  supabase/migrations/ (001-009 SQL files)
  messages/ (en.json, hi.json)
  public/templates/data/ (JSON), public/templates/images/, public/banners/, public/avatars/
  src/app/ (landing, auth, dashboard, templates, editor, share, profile, settings, api/)
  src/components/ (ui, layout, template, editor, profile, onboarding, common)
  src/lib/ (supabase, templateEngine, bannerRenderer, colorExtractor, downloadManager)
  src/stores/ (editor, user, template - Zustand)
  src/hooks/ (useTemplates, useProfile, useDownload, useFavorites, useAuth)
  src/types/ (template, user, editor, api)
  src/i18n/ (config, request)
  scripts/ (seed-templates)
  prompts/ (3 mega-prompts)
```

---

## 19. DEPLOYMENT

- Vercel: connect GitHub, auto-deploy on main
- Supabase: create project, enable Google Auth, run migrations, create storage bucket
- Env vars: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, APP_URL, APP_NAME

---

## 20. ANALYTICS

Track: user_signup, template_view, template_download, template_share, template_favorite, profile_update, banner_change, color_theme_change, search, language_change, religion_change, theme_change

---

## 21. PHASE ROADMAP

Phase 1 (NOW): Web app, all pages, Fabric.js editor, 30-50 templates, Google Auth, Supabase
Phase 2: Android (React Native), admin panel, bg removal, AI captions, freemium, Razorpay
Phase 3: Custom builder, video posters, marketplace, bulk gen, iOS, AI generation

---

## 22. ALL 66 DECISIONS

1. Name: AI Banner
2. Platform: Web first -> Android -> iOS
3. Templates: AI-assembled, user provides assets
4. Assets: Freepik licensed
5. Auth: Google Sign-In only
6. Required fields: Name only
7. Poster: Two-part (main + banner)
8. Banner: 30 universal, mandatory, variable height, auto-match
9. User types: Person + Company dual mode
10. Launch templates: 30-50 + 30 banners
11. Output: Native size, center-crop derived
12. Downloads: 5/day free, watermark after
13. Brand credit: On ALL posters always
14. Share: WhatsApp+Instagram+Facebook+Copy+Save, direct image
15. Website: Landing + browse without login
16. UI language: Hindi+English switchable
17. Poster text: Per template
18. Input: Hindi+English both
19. Analytics: Medium depth
20. Favorites: Yes + Recently Used
21. Premium: None Phase 1
22. Theme: Dark+Light toggle
23. Domain: TBD
24. Hosting: Vercel free
25. Backend: Supabase
26. Timeline: 3 days
27. Storage: JSON files + DB metadata
28. Responsive: Mobile-first
29. Placeholders: Unsplash
30. Gallery: Instagram-style rows
31. Editor: Split 60/40
32. Filters: Sidebar (e-commerce)
33. Nav: Bottom tabs + FAB
34. Preview: Real-time live
35. Colors: Pre-defined 8 themes
36. Banner select: Grid modal
37. Home: Hero + rows + favorites
38. Post-download: Share screen
39. Watermark: Semi-transparent diagonal text
40. Onboarding: 4-step (Language->Religion->Type->Details)
41. Search: Yes, event+category+keyword
42. Template images: Public folder
43. Upload max: 5MB
44. Photo control: Full position+zoom
45. Greeting: Fully editable
46. Custom text: Add any lines
47. Auto-match: Extract dominant + category fallback
48. Landing: Minimal + demo + browsable
49. Settings: Full (language,theme,religion,history,favorites,logout,delete,about)
50. DB migrations: Generated SQL files
51. Loading: Shimmer skeletons
52. Errors: Toasts + inline
53. Seed data: Included
54. Fonts: Google CDN
55. Docs: Full README + env + CLAUDE.md + .claude/
56. Avatar: Anime style
57. UI aesthetic: Glassmorphism clean
58. Animations: Framer Motion everywhere
59. Colors: Blue+Orange
60. i18n: next-intl + full JSON
61. Toasts: Sonner
62. Crop: react-easy-crop
63. Prompts: 3-part split
64. Religion: 7 options in onboarding
65. Religion feed: User's prominent, others collapsed
66. Religion change: Anytime in settings

---

## 23. CRITICAL REMINDERS FOR CLAUDE CODE

1. NEVER ask questions — all decisions are here
2. Mobile-first design
3. Two-part poster system (main + bottom banner)
4. Religion-based template filtering
5. Glassmorphism: clean, blue+orange, dark+light
6. Client-side rendering with Fabric.js
7. Shimmer skeletons everywhere
8. next-intl: every string = translation key
9. Framer Motion: animate everything
10. Supabase: DB + Auth + Storage
11. 5 downloads/day then watermark
12. Anime avatars when no photo
13. Both Person + Company profiles
14. Real-time canvas preview
15. Seed data must be included
16. SQL migration files generated
17. Complete i18n JSON files (en + hi)
