# AI Banner — Design Brief

> This file contains all visual and UX design decisions for the AI Banner app.
> Use this as reference when building UI components.

---

## Design Philosophy

"Premium glassmorphism that a non-tech person in tier-2 India can use without confusion."

- Clean, not cluttered
- Glassmorphism but accessible (not heavy blur/neon)
- Blue (#1E6FD9) = trust, Orange (#E8620A) = energy
- Mobile-first (90%+ users on phone)
- Both dark and light mode
- Every interaction animated (Framer Motion)
- Shimmer skeletons for all loading states

---

## Color System

### Primary: Blue
| Token | Hex | Usage |
|-------|-----|-------|
| blue-900 | #0A1628 | Dark mode page bg |
| blue-800 | #111D35 | Dark mode card surface |
| blue-700 | #1A2744 | Dark mode modal/elevated |
| blue-500 | #1E6FD9 | Primary buttons, active tabs, links |
| blue-400 | #2B88F0 | Primary hover state |
| blue-300 | #5BA3F5 | Light accent, badges |
| blue-200 | #A8D1FA | Lighter backgrounds |
| blue-100 | #E3F0FC | Lightest tint |

### Accent: Orange
| Token | Hex | Usage |
|-------|-----|-------|
| orange-600 | #E8620A | FAB button, accent primary |
| orange-500 | #F28527 | Accent hover |
| orange-400 | #F5A54D | Accent light |
| orange-200 | #FCDBB0 | Accent lighter |
| orange-100 | #FEF0DD | Accent lightest |

### Semantic
| Color | Hex | Usage |
|-------|-----|-------|
| Success | #22C55E | Download complete, save confirmed |
| Warning | #F59E0B | Download limit approaching |
| Error | #EF4444 | Upload failed, validation errors |
| Info | #2B88F0 | Tips, informational toasts |

### Dark Mode Surfaces
```
Page: #0A1628
Surface (cards): #111D35
Elevated (modals): #1A2744
Glass card: bg rgba(255,255,255,0.06), border rgba(255,255,255,0.1), blur 12px
Text primary: #E8E8ED
Text secondary: #9CA3B4
Text hint: #5A6478
Divider: rgba(255,255,255,0.06)
```

### Light Mode Surfaces
```
Page: #F5F7FA
Surface: #FFFFFF
Glass card: bg rgba(255,255,255,0.55), border rgba(255,255,255,0.6), blur 12px
Text primary: #1A2744
Text secondary: #5A6478
Text hint: #9CA3B4
Divider: rgba(0,0,0,0.06)
```

---

## Typography

| Role | Font | Weight | Sizes |
|------|------|--------|-------|
| Display | Inter / Noto Sans Devanagari | 700 | 30-36px |
| Heading | Inter / Noto Sans Devanagari | 600 | 20-24px |
| Subheading | Inter / Noto Sans Devanagari | 500 | 16-18px |
| Body | Inter / Noto Sans Devanagari | 400 | 14-16px |
| Caption | Inter / Noto Sans Devanagari | 400 | 12px |
| Mono | JetBrains Mono | 400 | 14px |

All loaded from Google Fonts CDN.

---

## Component Specs

### Cards (Glass)
- Border radius: 12px
- Padding: 16px
- Dark: bg-white/[0.06] border-white/10 backdrop-blur-xl
- Light: bg-white/55 border-white/60 backdrop-blur-xl

### Buttons
| Type | Style |
|------|-------|
| Primary | Blue gradient bg, white text, 8px radius, hover scale 1.02 |
| Accent | Orange gradient bg, white text, 8px radius |
| Ghost | Transparent bg, border, text color inherits |
| Danger | Red bg for destructive actions |

### FAB (Floating Action Button)
- Size: 56px circle
- Background: linear-gradient(135deg, #E8620A, #F28527)
- Shadow: 0 4px 12px rgba(232,98,10,0.3)
- Icon: Plus (+) white
- Position: Centered in bottom tab bar, raised above bar

### Bottom Tab Bar
- Height: 64px
- Background: glass (blur + semi-transparent)
- 5 items: Home, Templates, FAB, Profile, Settings
- Active: Blue icon + text
- Inactive: Gray icon + text
- Icons: Lucide React (Home, Grid, User, Settings)

### Template Cards
- Aspect ratio: poster's native ratio (mostly 9:16)
- Border radius: 12px
- Overlay at bottom: event name badge (semi-transparent black)
- Heart icon top-right for favorites
- Hover: scale 1.02 with Framer Motion
- Tap: scale 0.98 spring animation

### Input Fields
- Height: 44px
- Border radius: 8px
- Dark: bg-white/[0.06] border-white/10
- Light: bg-black/[0.03] border-black/[0.08]
- Focus: blue border ring
- Error: red border + red text below

### Tags / Category Chips
- Pill shape: 20px radius
- Active: blue-500 bg with white text
- Inactive: glass bg with secondary text
- Horizontal scrollable row

### Modals
- Border radius: 16px
- Background: glass card
- Overlay: rgba(0,0,0,0.5)
- Enter: scale from 0.95 + fade (Framer Motion)
- Exit: scale to 0.95 + fade

### Banner Color Swatches
- Size: 32px circles
- Arranged in horizontal row
- Selected: white border ring (2px)
- Each shows gradient of the color theme

---

## Screen Wireframes Summary

### Landing Page (Mobile)
```
[Logo "AI Banner" ---- [Login]]
[Hero: "Create stunning posters"]
[    "in 30 seconds"  orange   ]
[   subtitle text    ]
[  [Try now — free]  ]
[Interactive demo area]
[30s | 200+ | Free   ]
[Browse templates... ]
[Template grid 2-col ]
```

### Home Screen
```
[Good morning, Name ---- Avatar]
[Hero: Upcoming event + Create ]
[Recently used →→→→→→→]
[Favorites →→→→→→→→→→→]
[Hindu Festivals →→→→→]
[Political →→→→→→→→→→→]
[Business →→→→→→→→→→→→]
[Other festivals (collapsed)]
[Home] [Templates] [+] [Profile] [Settings]
```

### Template Gallery
```
[Search: templates...         ]
[All][Hindu][Political][Business]
[Filters | Template grid 2-col]
[sidebar | card card          ]
[       | card card           ]
[       | card card           ]
[Home] [Templates] [+] [Profile] [Settings]
```

### Poster Editor
```
+---------------------------+
|     CANVAS PREVIEW        |
|     (60% height)          |
|     Main poster +         |
|     Bottom banner          |
|     combined view         |
+---------------------------+
| [Person] [Company]        |
| Name: __________          |
| Designation: _____        |
| Greeting: editable        |
| [+ Add text]              |
| [Change Photo] [Banner]   |
| Color: O O O O O O O O   |
| [Download]  [Share]       |
+---------------------------+
```

### Share Screen
```
[     Poster preview       ]
[ Downloaded successfully! ]
[ Share your poster        ]
[ [WhatsApp] [Instagram]   ]
[ [Facebook] [Copy link]   ]
[ [Create another poster]  ]
```

### Onboarding (4 steps)
```
Step 1: [En] [हि] — Choose language
Step 2: Religion cards — Hindu/Muslim/Sikh/etc.
Step 3: [Person icon] [Company icon]
Step 4: Name*, Designation, Photo, Logo, Phone
[Get Started]
```

---

## Competitor Screenshots Reference

### What we're BETTER than:
- Brands.live: cluttered UI, watermarks, ads, forced registration
- Festival Post: dated design, crashes, poor fonts
- AdBanao: too many permissions, overwhelming options

### What we take inspiration from (not copy):
- Canva's clean template gallery layout
- Instagram's horizontal scroll category rows
- Notion's glassmorphism card style
- Linear's minimal dark mode aesthetic

---

## Banner Design Visual Guide

30 bottom banner designs with these style categories:

| Style # | Description | Height | Layout |
|---------|-------------|--------|--------|
| 1-5 | Minimal (name only) | 10% | Centered text, subtle bg |
| 6-10 | Standard (photo + name + designation) | 15-20% | Left photo, right text |
| 11-15 | Bold (large photo + name + designation + phone) | 25-30% | Centered layout |
| 16-20 | Business (logo + company + contact) | 15-20% | Logo left, details right |
| 21-25 | Decorative (ornamental borders + text) | 20-25% | Styled borders, centered |
| 26-30 | Full (photo + name + all details + logo) | 35-40% | Two-column layout |

Each banner MUST render correctly with both Person and Company data.
Each banner MUST look good with all 8 color themes.
