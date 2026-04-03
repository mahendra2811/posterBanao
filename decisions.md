# AI Banner — All Product Decisions Reference

> 66 decisions made during the product planning session (April 2026).
> This file is a quick-reference index. Full details are in CLAUDE.md.

---

## Product & Scope

| # | Question | Decision |
|---|----------|----------|
| 1 | Working name | AI Banner |
| 2 | Phase 1 platform | Web only (Next.js), then Android, then iOS |
| 3 | Template creation method | AI tools assemble templates, user provides background assets |
| 4 | Asset source | Freepik (user handles licensing) |
| 5 | Build timeline | 3 days, full-time (8+ hrs/day) |
| 6 | Build method | Claude Code autonomous (--dangerously-skip-permissions) |
| 7 | Templates at launch | 30-50 main posters + 30 bottom banners |
| 8 | Template images | Manually created in Figma/Photoshop, Unsplash for dev placeholders |

## Authentication & Users

| # | Question | Decision |
|---|----------|----------|
| 9 | Auth method | Google Sign-In only (free, no OTP cost) |
| 10 | Login wall | Browse without login, login required only for download |
| 11 | Required profile fields | Name only. Everything else optional. |
| 12 | Dual profile | Yes — Person (photo+name+designation) + Company (name+logo), from Day 1 |

## Religion & Personalization

| # | Question | Decision |
|---|----------|----------|
| 13 | Religion in onboarding | Hindu / Muslim / Sikh / Christian / Jain / Buddhist / No preference |
| 14 | Feed personalization | User's religion festivals prominent, others in collapsed section |
| 15 | Other religion visibility | Collapsed "Other festivals" section at bottom |
| 16 | Religion changeable | Yes, anytime in settings, instant feed update |

## Poster System

| # | Question | Decision |
|---|----------|----------|
| 17 | Poster structure | Two-part: Main poster (event) + Bottom banner (user branding) |
| 18 | Bottom banner count | 30 universal designs |
| 19 | Banner mandatory | Yes, always. Minimum = just name. |
| 20 | Banner height | Variable (10-40%) per design |
| 21 | Banner persistence | Uses last selected by default, changeable per poster |
| 22 | Auto color-match | Extract dominant color from poster → category fallback → manual override |
| 23 | Color themes | 8 pre-defined: Golden, Blue, Red, Green, White, Dark, Orange, Pink |
| 24 | Output formats | One native size per template, center-crop for derived |
| 25 | Orientation rules | Vertical→vertical, Horizontal→horizontal, Square→both |

## Editor

| # | Question | Decision |
|---|----------|----------|
| 26 | Editor layout | Split view: canvas 60% top, controls 40% bottom |
| 27 | Canvas update | Real-time live preview (updates on every keystroke) |
| 28 | Greeting text | Fully editable by user |
| 29 | Custom text | User can add any extra text lines |
| 30 | Photo control | Full position + zoom within frame |
| 31 | No-photo avatar | Anime-style (male/female/neutral based on data) |
| 32 | Banner selection UI | Grid popup/modal showing all 30 banners |
| 33 | Color selection UI | Pre-defined circular swatches in a row |

## Download & Sharing

| # | Question | Decision |
|---|----------|----------|
| 34 | Free downloads | 5/day, resets at midnight IST |
| 35 | After limit | Download WITH watermark |
| 36 | Watermark style | "AI Banner" semi-transparent diagonal text across poster |
| 37 | Brand credit | "Made with AI Banner" on ALL posters always (bottom-right corner) |
| 38 | Share options | WhatsApp + Instagram + Facebook + Copy + Save to Gallery |
| 39 | Share method | Direct image (no link sharing in Phase 1) |
| 40 | Post-download flow | Redirect to share screen |

## UI & Design

| # | Question | Decision |
|---|----------|----------|
| 41 | UI aesthetic | Glassmorphism, clean + accessible, unique but simple |
| 42 | Color scheme | Blue (#1E6FD9) + Orange (#E8620A) |
| 43 | Theme | Both dark + light, user toggleable |
| 44 | Responsive | Mobile-first |
| 45 | Navigation | Bottom tab bar with floating FAB (+) center |
| 46 | Home screen | Hero event banner + category rows + favorites |
| 47 | Gallery layout | Instagram-style category rows (horizontal scroll) + 2-column grid |
| 48 | Gallery filters | Sidebar filter panel (e-commerce style) |
| 49 | Landing page | Minimal hero + 3 stats + interactive demo + browsable templates |
| 50 | Animations | Framer Motion everywhere (pages, modals, micro-interactions) |
| 51 | Loading states | Shimmer skeletons everywhere (no spinners) |
| 52 | Error handling | Toasts (Sonner) for actions + inline errors for forms |

## Language & i18n

| # | Question | Decision |
|---|----------|----------|
| 53 | UI language | Hindi + English (user switchable) |
| 54 | Poster text language | Per template (some Hindi, some English, some both) |
| 55 | User input script | Both Hindi (Devanagari) and English supported |
| 56 | i18n library | next-intl with complete JSON translation files |
| 57 | Font loading | Google Fonts CDN (Inter + Noto Sans Devanagari) |

## Features

| # | Question | Decision |
|---|----------|----------|
| 58 | Favorites | Yes + "Recently Used" section on home |
| 59 | Search | Yes — by event name, category, keyword |
| 60 | Premium gating | None in Phase 1. All unlocked. |
| 61 | Analytics | Medium: downloads + shares + template views |
| 62 | Settings page | Full: language, theme, religion, history, favorites, logout, delete, about/privacy |

## Technical

| # | Question | Decision |
|---|----------|----------|
| 63 | Hosting | Vercel (free tier) |
| 64 | Backend | Supabase (Postgres + Auth + Storage) |
| 65 | Template storage | Both JSON files (speed) + DB (metadata/tracking) |
| 66 | Template images | Public folder in Next.js repo |
| 67 | Upload max | 5MB |
| 68 | Canvas engine | Fabric.js 6.x (client-side) |
| 69 | DB migrations | Generated SQL files in /supabase/migrations/ |
| 70 | Seed data | 5-10 dummy templates + 2 profiles included |
| 71 | Documentation | Full README + env.example + CLAUDE.md + .claude/ |
| 72 | Toast library | Sonner |
| 73 | Crop library | react-easy-crop |
| 74 | Prompt delivery | Split into 3 prompts: Setup, Core App, Editor Engine |
| 75 | Domain | TBD (placeholder for now) |

---

## Phase Roadmap

### Phase 1 (NOW — 3 days)
Web app, all pages, Fabric.js editor, 30-50 templates, Google Auth, Supabase
NOT: Android, admin panel, AI, offline, video, payments

### Phase 2 (After validation)
Android (React Native), admin panel, bg removal, AI captions, freemium (Rs99/mo), Razorpay
NOT: iOS, custom builder, video, marketplace

### Phase 3 (After 10K+ users)
Custom builder, video posters, marketplace, bulk gen, iOS, AI generation, API
