# Shivang Gupta — Linktree Portfolio

A modern, Gen-Z Bento-style Linktree portfolio built with **Next.js 16** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS v4**. All profile details, bio, avatar, and social links are driven from a single separate JSON file (`public/data/links.json`).

## Features

- **JSON-Driven Content:** Update profile info, bio, avatar path, default theme, and all social URLs in [`public/data/links.json`](public/data/links.json) without touching application code (SSR initial fallback + live client fetch).
- **8 Social & Contact Cards:** Strictly includes **Instagram**, **YouTube**, **X**, **LinkedIn**, **Spotify** (with animated equalizer bars), **GitHub**, **WhatsApp**, and **Message Me** in a balanced 2-column Bento layout.
- **3D Tactile UI:** Spatial perspective card tilt (`Tilt3DCard`) with `preserve-3d` depth layers, modern 3D sculpted headings, permanent platform-tinted borders/accents, and native touch feedback on mobile/iOS.
- **Organic Blob Profile Photo:** Custom SVG rounded blob mask with a circular profile photo favicon (`src/app/icon.png` & `src/app/apple-icon.png`).
- **Light & Dark Mode:** Dedicated Sun (Light) and Moon (Dark `#1d1d1d`) buttons with `localStorage` persistence and zero-flash initialization (defaults to Light mode).

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Cache Components)
- **UI & Styling:** React 19, Tailwind CSS v4, TypeScript
- **Fonts:** `Bricolage Grotesque`, `Space Grotesk`, and `JetBrains Mono` via `next/font/google`

## Project Structure

```text
├── public/
│   ├── data/
│   │   └── links.json            # Single source of truth for profile & all 8 URLs
│   └── profile.jpg               # Profile photo
└── src/
    ├── app/
    │   ├── apple-icon.png        # iOS home screen icon
    │   ├── globals.css           # Tailwind v4 theme, dot grid, 3D titles & animations
    │   ├── icon.png              # Browser tab favicon
    │   ├── layout.tsx            # Fonts, metadata, and no-flash theme init script
    │   └── page.tsx              # Home page entry
    ├── components/
    │   ├── BentoLinkCard.tsx     # Platform-styled 3D social link cards
    │   ├── LinktreePortfolio.tsx # Main portfolio layout & live JSON loader
    │   ├── SocialIcons.tsx       # Custom SVG brand & theme icons
    │   ├── ThemeToggle.tsx       # Dedicated Sun (Light) / Moon (Dark) switcher
    │   └── Tilt3DCard.tsx        # Mouse & touch 3D perspective tilt wrapper
    └── types/
        └── portfolio.ts          # TypeScript types for links.json
```

## Customization

### Edit Links, Name, or Bio
Modify [`public/data/links.json`](public/data/links.json):

```json
{
  "profile": {
    "name": "Shivang Gupta",
    "avatar": "/profile.jpg?v=4",
    "bio": "Curious mind · Quiet hustle · Always evolving.",
    "themeDefault": "light"
  },
  "links": [
    {
      "id": "instagram",
      "platform": "instagram",
      "label": "Instagram",
      "tagline": "Snapshots, reels & life",
      "url": "https://www.instagram.com/shivang17d/",
      "badge": "Visuals",
      "span": 1
    }
  ]
}
```

### Replace Profile Photo
Replace `public/profile.jpg` (or point `profile.avatar` in `public/data/links.json` to any image URL). To update the browser tab icon as well, replace `src/app/icon.png` and `src/app/apple-icon.png`.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint & typecheck
npm run lint
npx tsc --noEmit

# Production build & start
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
