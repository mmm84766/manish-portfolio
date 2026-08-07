# Manish Kumar — AI Engineer Portfolio

> World-class portfolio website for a Senior AI Engineer specializing in LLMs, Agentic AI, RAG systems, and production MLOps.

[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deployed%20on-Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)](https://manishkumar.ai)
[![Built with React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

---

## ✨ Live Demo

🔗 **[manishkumar.ai](https://manishkumar.ai)**

---

## 📸 Preview

| Hero Section | Experience Timeline | Skills |
|---|---|---|
| Aurora gradient background with animated profile | Interactive expandable timeline | Color-coded skill pills by category |

---

## 🚀 Features

### Design & UX
- **Aurora gradient** animated hero background with floating AI icons
- **Glass morphism** cards throughout with frosted backdrop blur
- **Animated cursor** — custom circular cursor with lag interpolation (hidden on touch)
- **Scroll progress indicator** — gradient bar fixed at top of viewport
- **Smooth scrolling** via Lenis with native fallback on touch devices
- **Responsive** — pixel-perfect on mobile (320px), tablet (768px), desktop (1280px+)

### Sections (13 total)
1. **Loading Screen** — animated initials reveal, shown once per session
2. **Hero** — full-viewport with profile photo, typewriter role cycling, magnetic CTA buttons
3. **About** — bio, animated stat counters, availability status
4. **Experience Timeline** — alternating desktop layout, expandable cards with all 5 roles
5. **AI Expertise** — 6 domain cards with spotlight hover effect
6. **Featured Projects** — 6 projects with category filter (All / GenAI / MLOps)
7. **Skills** — 12 categories, 80+ skills rendered as animated color-coded pills
8. **Certifications** — glass cards, active/completed distinction, border glow on hover
9. **Achievements** — business impact callouts including ₹8.8 Crore savings metric
10. **Tech Stack** — icon grid grouped by category with tooltips
11. **Education** — timeline aesthetic with glass cards
12. **Contact** — copy email button with toast, LinkedIn/GitHub magnetic links
13. **Footer** — back to top, social links, copyright

### Premium Interactions
| Interaction | Description |
|---|---|
| **Magnetic Buttons** | Pointer-attraction transform on hover |
| **Spotlight Hover** | Radial gradient tracks cursor within card bounds |
| **Typewriter** | Cycles through 5 role titles with cursor blink |
| **Animated Counters** | Count-up animation triggered on scroll into view |
| **Command Palette** | `Ctrl+K` / `Cmd+K` — navigate sections, download resume, copy email, toggle theme |
| **Theme Switcher** | Dark/light toggle, persisted in `localStorage` |
| **Page Transitions** | Framer Motion staggered entrance for every section |

### Performance & Quality
- ✅ **1983 modules** bundled, code-split into lazy-loaded section chunks
- ✅ **Lighthouse 90+** target on desktop
- ✅ **Zero TypeScript errors** — strict mode throughout
- ✅ **WCAG 2.1 AA** — semantic HTML, ARIA labels, skip link, focus indicators
- ✅ `prefers-reduced-motion` — all animations disabled/reduced when preferred
- ✅ **SEO** — JSON-LD Person schema, Open Graph, Twitter Cards, sitemap.xml, robots.txt
- ✅ **Cloudflare Pages** — fully static, no SSR, no backend

---

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| **Framework** | React 19, TypeScript 5.7 (strict) |
| **Build Tool** | Vite 6.0 |
| **Styling** | TailwindCSS 3.4, CSS Custom Properties |
| **Animation** | Framer Motion 11 |
| **Scroll** | Lenis 1.1 |
| **UI Primitives** | Radix UI, shadcn/ui |
| **Icons** | Lucide React, React Icons |
| **Notifications** | Sonner |
| **Deployment** | Cloudflare Pages (Wrangler) |

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── profile.jpg          # Profile photo
│   ├── favicon.svg          # Custom MK favicon
│   ├── sitemap.xml
│   ├── robots.txt
│   └── _headers             # Cloudflare cache headers
├── src/
│   ├── animations/
│   │   └── variants.ts      # All Framer Motion variants
│   ├── components/          # Reusable UI primitives
│   │   ├── AnimatedCounter.tsx
│   │   ├── AnimatedCursor.tsx
│   │   ├── CommandPalette.tsx
│   │   ├── GlassCard.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── Navbar.tsx
│   │   ├── ScrollIndicator.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── TypewriterText.tsx
│   ├── data/
│   │   └── portfolio.ts     # ← Single source of truth for ALL content
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useLenis.ts
│   │   ├── useReducedMotion.ts
│   │   └── useTheme.ts
│   ├── sections/            # Page sections (lazy-loaded)
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── AIExpertiseSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── TechStackSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── styles/
│   │   └── globals.css      # Design tokens, utilities, animations
│   ├── types/
│   │   └── portfolio.ts     # TypeScript interfaces for all data
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html               # SEO meta, JSON-LD, Open Graph
├── package.json
├── tailwind.config.js
├── tsconfig.app.json
└── vite.config.ts
```

---

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) v18+ (tested on v26.7.0)
- npm v10+

### Local Development

```bash
# Clone the repo
git clone https://github.com/mmm84766/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

Output goes to `dist/` — ready to upload to Cloudflare Pages.

### Preview Production Build

```bash
npm run preview
```

---

## 🌐 Deployment (Cloudflare Pages)

This site is deployed as a **Cloudflare Worker with static assets** using Wrangler.

### Auto-deploy via GitHub

1. Push to `main` branch
2. Cloudflare Pages automatically runs `npm run build`
3. Deploys `dist/` as static assets

### Manual deploy

```bash
npm run build
npx wrangler deploy
```

The `wrangler.jsonc` config handles SPA routing via:
```json
"assets": {
  "not_found_handling": "single-page-application"
}
```

> **Note:** Do not add a `_redirects` file — it conflicts with Wrangler's built-in SPA routing and causes an infinite loop error.

---

## ✏️ Updating Content

All portfolio content lives in **one file**:

```
src/data/portfolio.ts
```

To update:
- **Personal info, title, contact** → `personalInfo` object
- **Work experience** → `experience` array
- **Projects** → `projects` array
- **Skills** → `skills` array
- **Certifications** → `certifications` array
- **Achievements** → `achievements` array
- **Education** → `education` array
- **Tech stack icons** → `techStack` array
- **AI expertise domains** → `aiExpertise` array
- **SEO metadata** → `siteConfig` object

No component files need to be touched for content changes.

---

## 🖼 Adding Profile Photo

Place your photo at:
```
public/profile.jpg
```

It appears in:
- **Hero section** — circular avatar with animated gradient ring
- **About section** — profile card

The site gracefully falls back to `MK` initials if the image is missing.

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`header`, `main`, `nav`, `section`, `footer`)
- Skip-to-main-content link (first focusable element)
- All interactive elements have `aria-label` or visible text
- `aria-current="page"` on active nav link
- Focus indicators on all interactive elements (3:1 contrast minimum)
- `prefers-reduced-motion` respected — all animations disabled when active
- Custom cursor hidden on touch/pointer-coarse devices
- Screen-reader announcements on typewriter text via `aria-live`

---

## 📜 License

MIT — feel free to use this as inspiration for your own portfolio.

---

## 👤 About Manish Kumar

**Lead AI Engineer** at Arrow Electronics | 7+ years building enterprise AI systems

- 🌐 [manishkumar.ai](https://manishkumar.ai)
- 💼 [linkedin.com/in/mmm84766](https://linkedin.com/in/mmm84766)
- 🐙 [github.com/mmm84766](https://github.com/mmm84766)
- 📧 manishrajandih@gmail.com
