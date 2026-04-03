# AI Banner

> India-first event-based poster generation platform

Create stunning festival, political, and business posters in 30 seconds. Select a template, auto-fill with your profile data, download, and share on WhatsApp.

## Quick Start

### Prerequisites
- Node.js 20+
- npm 10+
- Supabase account (free tier)
- Google Cloud Console project (for OAuth)

### Setup

1. **Clone and install**
```bash
git clone <repo-url>
cd ai-banner
npm install
```

2. **Environment variables**
```bash
cp .env.example .env.local
# Fill in your Supabase and Google OAuth credentials
```

3. **Supabase setup**
- Create a new Supabase project at https://supabase.com
- Go to Authentication > Providers > Enable Google
- Add your Google OAuth client ID and secret
- Run the migration files:
```bash
# Copy each file from /supabase/migrations/ and run in Supabase SQL editor
# Or use Supabase CLI:
npx supabase db push
```
- Create a storage bucket named `user-uploads` (private)

4. **Seed template data**
```bash
npx tsx scripts/seed-templates.ts
```

5. **Run development server**
```bash
npm run dev
```

Open http://localhost:3000

### Build for production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel
```
Or connect GitHub repo to Vercel for auto-deploys.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 |
| UI Components | ShadCN UI |
| Canvas | Fabric.js 6 |
| State | Zustand + React Query |
| Animations | Framer Motion |
| i18n | next-intl (Hindi + English) |
| Auth | Supabase Auth (Google Sign-In) |
| Database | Supabase (PostgreSQL) |
| Storage | Supabase Storage + /public/ |
| Hosting | Vercel |
| Toasts | Sonner |
| Crop | react-easy-crop |
| Icons | Lucide React |

## Project Structure

```
src/
  app/           — Next.js App Router pages
  components/    — React components (ui, layout, editor, template, etc.)
  lib/           — Utilities (supabase, templateEngine, colorExtractor, etc.)
  stores/        — Zustand stores (editor, user, template)
  hooks/         — Custom React hooks
  types/         — TypeScript type definitions
  i18n/          — Internationalization config
public/
  templates/     — Template JSON files + background images
  banners/       — Banner design files
  avatars/       — Anime avatar placeholders
messages/
  en.json        — English translations
  hi.json        — Hindi translations
supabase/
  migrations/    — SQL migration files
```

## Key Features

- **Two-part poster system**: Main poster + customizable bottom banner
- **Dual profile mode**: Person (photo+name+designation) + Company (logo+name)
- **Religion-based personalization**: Shows relevant festivals only
- **30 banner designs**: Universal, auto color-matching
- **Real-time canvas preview**: Updates as you type
- **5 free downloads/day**: Watermark after limit
- **Hindi + English**: Full bilingual UI
- **Dark + Light mode**: User toggleable
- **No login to browse**: Login required only for download

## License

Proprietary — All rights reserved.
