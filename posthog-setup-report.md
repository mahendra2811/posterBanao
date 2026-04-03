<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into your AI Banner Next.js 15 App Router project.

## Summary

**Client-side initialization** (`instrumentation-client.ts`): PostHog is initialized at the root level using the Next.js `instrumentation-client.ts` file, routing events through a `/ingest` reverse proxy configured in `next.config.ts`. Exception capture is enabled automatically.

**User identification** (`src/hooks/useAuth.ts`): Users are identified in PostHog immediately after their profile is fetched from Supabase, passing email, name, language, religion, and primary mode as person properties. Users are reset on sign-out to prevent cross-user data leakage.

**Server-side tracking** (`src/app/(auth)/auth/callback/route.ts`): New user signups and returning user sign-ins are captured server-side using `posthog-node`, ensuring these critical auth events are reliably tracked regardless of browser state.

**Onboarding funnel** (`src/app/(auth)/onboarding/page.tsx`): Each step completion is tracked with step number and name, and the final `onboarding_completed` event captures language, religion, and profile mode choices. Errors are captured with `captureException`.

**Download tracking** (`src/hooks/useDownload.ts`): Every poster download is tracked with template ID, banner ID, profile mode, watermark status, and remaining free download quota — enabling watermark-to-upgrade conversion analysis.

**Favorites tracking** (`src/hooks/useFavorites.ts`): Template favoriting and unfavoriting are tracked with template ID.

**Profile tracking** (`src/hooks/useProfile.ts`): Profile updates, photo uploads, and logo uploads are tracked with relevant properties (fields updated, file size, file type).

## Events

| Event | Description | File |
|-------|-------------|------|
| `user_signed_up` | New user created via Google OAuth | `src/app/(auth)/auth/callback/route.ts` |
| `user_signed_in` | Existing user signed in via Google OAuth | `src/app/(auth)/auth/callback/route.ts` |
| `sign_in_clicked` | User clicked the Sign in with Google button | `src/app/(auth)/login/page.tsx` |
| `onboarding_step_completed` | User completed a step in the onboarding flow | `src/app/(auth)/onboarding/page.tsx` |
| `onboarding_completed` | User finished all 4 onboarding steps | `src/app/(auth)/onboarding/page.tsx` |
| `template_downloaded` | User downloaded a poster | `src/hooks/useDownload.ts` |
| `template_favorited` | User added a template to favorites | `src/hooks/useFavorites.ts` |
| `template_unfavorited` | User removed a template from favorites | `src/hooks/useFavorites.ts` |
| `profile_updated` | User saved changes to their person or company profile | `src/hooks/useProfile.ts` |
| `profile_photo_uploaded` | User uploaded a profile photo | `src/hooks/useProfile.ts` |
| `profile_logo_uploaded` | User uploaded a company logo | `src/hooks/useProfile.ts` |
| `user_signed_out` | User signed out of their account | `src/hooks/useAuth.ts` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard — Analytics basics**: https://us.posthog.com/project/366851/dashboard/1424985
- **Signup & Onboarding Funnel** (conversion funnel): https://us.posthog.com/project/366851/insights/qvMiKAVx
- **Daily Downloads & Favorites** (engagement trend): https://us.posthog.com/project/366851/insights/h8lRYl2m
- **New Users vs Returning Sign-ins** (growth trend): https://us.posthog.com/project/366851/insights/EsC4JeRl
- **Unique Downloaders (Last 30 Days)** (KPI number): https://us.posthog.com/project/366851/insights/V3YmAPYd
- **Churn Signal: Daily Sign-outs** (churn indicator): https://us.posthog.com/project/366851/insights/tCgLrVMR

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
