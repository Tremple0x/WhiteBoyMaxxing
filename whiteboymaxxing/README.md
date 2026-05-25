# WHITEBOYMAXXING ($WBM)

> A brutalist cyber-grunge memecoin landing site, born in a 2 AM gas station parking lot.

Built with **Next.js 14** (App Router) + **Tailwind CSS**. Ready to deploy to **Vercel** in one click.

---

## 🛹 Quick Start (Local Dev)

```bash
# 1. install deps
npm install

# 2. run dev server
npm run dev

# 3. open
http://localhost:3000
```

## 🔥 Deploy to Vercel (Recommended Path)

The site is set up so it deploys with **zero config**. Three ways to ship it:

### Option A — One-Click via GitHub (easiest)

1. Create a new GitHub repo and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "initial 2am parking lot drop"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/whiteboymaxxing.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), click **Import Git Repository**, pick the repo.
3. Vercel auto-detects Next.js. Hit **Deploy**. Done. Live URL in ~60 seconds.

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel               # follow prompts for first deploy
vercel --prod        # ship to production
```

### Option C — Drag & Drop

Run `npm run build` then drag the project folder into the Vercel dashboard.

---

## 🎨 Customize Before You Launch

These are the things you'll want to change before the world sees it. All easy edits.

### 1. Contract address
Open `app/components/HowToBuy.jsx` and replace:
```js
const CONTRACT = "WBMxxxYourContractAddressHerexxxxxxxxxxxxxxxxx";
```
with your real $WBM mint address.

### 2. Socials
In `app/components/Community.jsx`, find the `Socials` block:
```jsx
{ l: "X / TWITTER", h: "https://x.com" },
{ l: "TELEGRAM", h: "#" },
{ l: "DISCORD", h: "#" },
{ l: "DEXSCREEN", h: "#" },
```
Drop in your real handles.

### 3. SEO / OG image
`app/layout.jsx` controls the meta tags. You can add an OG image by dropping a `og.png` into `public/` and adding:
```js
openGraph: { images: ["/og.png"] }
```

### 4. Custom domain
After deploying to Vercel, go to **Project → Settings → Domains** and add `whiteboymaxxing.xyz` (or whatever you registered). Vercel handles SSL automatically.

---

## 📁 Project Structure

```
whiteboymaxxing/
├── app/
│   ├── components/
│   │   ├── Navbar.jsx       # graffiti nav + scrolling ticker
│   │   ├── Hero.jsx         # 2 AM gas station SVG scene + title
│   │   ├── Manifesto.jsx    # the 6 tenets + chrome stickers
│   │   ├── Tokenomics.jsx   # CRT monitor with pie chart
│   │   ├── Roadmap.jsx      # punk flyer wall, 4 phases
│   │   ├── HowToBuy.jsx     # fake Windows XP setup wizard
│   │   ├── Community.jsx    # phpBB-style forum + skate zine
│   │   └── Footer.jsx       # WBM 4 LIFE + visitor counter
│   ├── globals.css          # ALL the FX: scanlines, glitch, neon, grain
│   ├── layout.jsx           # CRT overlay + meta tags
│   └── page.jsx             # composes everything
├── public/                  # static assets (drop logos/og.png here)
├── package.json
├── next.config.mjs
├── tailwind.config.js       # custom colors + animations
├── postcss.config.js
├── jsconfig.json
└── README.md
```

## 🎛 Aesthetic System Cheat Sheet

The whole vibe runs on a fixed palette and a few reusable classes. If you want to tweak, here's where:

| Color   | Hex      | Vibe                                     |
| ------- | -------- | ---------------------------------------- |
| `neon`  | `#39ff14`| Xbox Live lobby green / Monster glow     |
| `toxic` | `#00ff41`| CRT phosphor                             |
| `rust`  | `#ff6b1a`| Convenience store flicker / sodium lamp  |
| `blood` | `#ff2a2a`| Warning labels / brake lights            |
| `chrome`| `#c8c8d0`| Tribal borders / wet metal               |
| `dirty` | `#e8e3d3`| Off-white / aged paper                   |
| `ink`   | `#0a0a0a`| Wet pavement                             |

### Reusable CSS classes (in `globals.css`)

- `.neon-green`, `.neon-orange`, `.neon-blood`, `.neon-chrome` — glow text
- `.glitch` — RGB-split glitch text (requires `data-text` attribute matching the contents)
- `.text-3d-toxic`, `.text-3d-rust` — chunky stacked-shadow display text
- `.chrome-border`, `.tribal-border`, `.punk-border` — frames
- `.crt-screen` — phosphor-green CRT effect
- `.wet-pavement` — multi-gradient background
- `.danger-stripes`, `.toxic-stripes` — caution-tape strips
- `.scanlines`, `.grain` — global CRT/film texture overlays
- `.xp-btn` — chunky Windows XP-style button
- `.flicker-sign`, `.screen-flicker`, `.hover-glitch` — animations
- `.marquee-track`, `.marquee-track-fast` — scrolling tickers
- `.sticker` — slightly-rotated overlay tag

## 🛠 Tech Notes

- **Next.js 14 App Router** — server-rendered by default, fast TTFB, SEO-friendly
- **No external image dependencies** — the hero gas station is pure inline SVG, so it loads instantly and the build is tiny
- **All animations are CSS** — no JS animation libs, keeps it lean
- **Mobile responsive** — every section collapses cleanly to single-column on small screens
- **`"use client"`** is used only where state/effects are needed (Navbar clock, Hero glitch loop, Tokenomics hover, HowToBuy copy button). Everything else stays server-rendered.

## 🧯 Performance / Vercel-Friendly

- Lighthouse-friendly out of the box
- Bundle size stays small because there are no image files
- Fonts loaded from Google Fonts CDN (you can self-host later for extra perf points)

## 📜 License

Use it. Fork it. Light a cart in our honor.

---

```
   ___________________________
  |  IF FOUND, RETURN TO:    |
  |  the parking lot         |
  |  pump 7                  |
  |  2:14 AM                 |
  |  no questions asked.     |
  |__________________________|
              | |
             _| |_
            |_____|
```

★ WBM 4 LIFE ★
