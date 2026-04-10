# TR Capital — Complete Project Blueprint

> **Document Purpose:** This is the complete digital DNA of the TR Capital web application (rebuilt from IE Fund). Every architectural decision, component behavior, data structure, API contract, design token, and user flow is documented here. An AI or engineer should be able to rebuild the entire production-ready application solely from this file.

---

## 1. Project Overview

### Project Name
**TR Capital**

### Type
Venture Capital Firm Website — Fintech / Investment Marketing Platform

### Core Purpose
TR Capital is the official digital presence of a venture capital firm. It serves three primary purposes:
1. **Brand Communication** — Communicates the fund's investment philosophy, thesis, and values to founders and co-investors
2. **Portfolio Showcase** — Publicly displays portfolio companies with rich context about each investment
3. **Deal Sourcing** — Provides a structured multi-step pitch submission form so entrepreneurs can submit their startups for consideration

This is **not** a transactional investment platform. There are no user accounts, no financial transactions, and no dashboards for managing money. It is a content-rich marketing and lead-generation website backed by a lightweight API that stores pitch submissions.

### Target Users
- **Primary:** Early-stage founders (Seed to Series A) looking for VC backing
- **Secondary:** Co-investors, LPs, and institutional partners evaluating TR Capital
- **Tertiary:** Talent and ecosystem participants who follow TR Capital's research content

### Key Features Summary
| Feature | Description |
|---|---|
| Homepage | Hero section + value propositions + latest insights preview + CTA |
| Partnerships Page | Fund's investment philosophy and sector focus areas |
| Portfolio Page | Filterable grid of all portfolio companies |
| Portfolio Detail | Slug-based individual company pages with articles |
| Insights Blog | Research articles listing with tag filtering |
| Insights Article | Full-length research articles |
| Pitch Submission | 3-step multi-field form saved to MongoDB |
| Legal Pages | Privacy Policy and Terms of Service |
| Responsive Design | Fully mobile-optimized with animated mobile nav |

### What Makes It Unique
- **Premium fintech aesthetic** applied to a VC website — goes beyond typical VC sites in visual quality
- **Data-rich portfolio pages** with long-form articles per company
- **Multi-step pitch form** with progress bar, field validation, and animated step transitions
- **Static data architecture** — blog and portfolio content lives in `.jsx` data files, requiring zero CMS complexity
- **Framer Motion-powered** page-level and component-level animations throughout

---

## 2. System Architecture

### Frontend Tech Stack

| Technology | Version | Role |
|---|---|---|
| React | 19.2.0 | UI framework |
| Vite | 7.2.4 | Build tool and dev server |
| React Router DOM | 7.12.0 | Client-side routing |
| Tailwind CSS | 4.1.18 | Utility-first styling |
| @tailwindcss/vite | 4.1.18 | Tailwind Vite integration (replaces tailwind.config.js) |
| Framer Motion | 12.26.2 | Animations and transitions |
| Lucide React | 0.562.0 | Icon library |
| clsx | 2.1.1 | Conditional class name utility |
| tailwind-merge | 3.4.0 | Intelligent Tailwind class merging |

### Backend Tech Stack

| Technology | Version | Role |
|---|---|---|
| Node.js | 20+ (ES Modules) | Runtime |
| Express | 5.2.1 | HTTP server framework |
| Mongoose | 9.1.3 | MongoDB ODM |
| MongoDB | 7.0.0 (driver) | Database driver |
| dotenv | 17.2.3 | Environment variable loading |
| cors | 2.8.5 | Cross-Origin Resource Sharing |

### Database
- **Type:** MongoDB (NoSQL document database)
- **Hosting:** MongoDB Atlas (cloud-hosted, free tier or M10+)
- **ODM:** Mongoose 9 with schema validation
- **Collections:** `contacts` (single collection)
- **Connection:** Via `MONGO_URI` string in `.env`

### Authentication System
**None.** TR Capital is a fully public-facing website. There are no user accounts, no login/signup flows, no sessions, no JWTs. The only "protected" operation is saving contact form submissions — this is protected via server-side Mongoose schema validation, not access control.

### Hosting & Deployment
- **Frontend:** Deploy to Vercel (recommended) or Netlify
  - Build command: `npm run build`
  - Output directory: `dist`
  - Environment variable: `VITE_API_URL` pointing to backend
- **Backend:** Deploy to Railway, Render, or Fly.io
  - Start command: `npm start`
  - Environment variable: `MONGO_URI`
- **Database:** MongoDB Atlas (already cloud-hosted)

### Complete Folder Structure

```
trcapital/                              ← Root project folder
├── backend/                            ← Node.js / Express API server
│   ├── .env                            ← Secrets (MONGO_URI) — NEVER commit
│   ├── .gitignore                      ← Excludes node_modules, .env
│   ├── models/
│   │   └── Contact.js                  ← Mongoose schema for pitch submissions
│   ├── server.js                       ← Main Express app entry point
│   ├── package.json                    ← Backend dependencies and scripts
│   └── package-lock.json
│
└── frontend/                           ← React / Vite application
    ├── .gitignore
    ├── eslint.config.js                ← ESLint rules for React + hooks
    ├── vite.config.js                  ← Vite + React + Tailwind plugins
    ├── package.json                    ← Frontend dependencies and scripts
    ├── package-lock.json
    ├── public/                         ← Static files (favicon, etc.)
    └── src/
        ├── main.jsx                    ← React DOM root render entry point
        ├── App.jsx                     ← Route definitions (React Router)
        ├── App.css                     ← Empty (Tailwind handles all styling)
        ├── index.css                   ← Tailwind directives + @theme tokens + utilities
        │
        ├── assets/                     ← Static image assets
        │   ├── TRCapital.png           ← Brand logo (renamed from IeFund.png)
        │   ├── skillinabox.jpg         ← Portfolio company logo
        │   ├── blup.jpg                ← Portfolio company logo
        │   ├── prepbytes.jpg           ← Portfolio company logo
        │   ├── eventbeep.jpg           ← Portfolio company logo
        │   ├── extraaedge.jpg          ← Portfolio company logo
        │   ├── FinPulse.png            ← Additional asset
        │   ├── Vitality.png            ← Additional asset
        │   ├── img1.png                ← Placeholder image
        │   ├── img2.png                ← Placeholder image
        │   ├── img3.png                ← Placeholder image
        │   └── nebula.png              ← Decorative background image
        │
        ├── components/                 ← Reusable UI components
        │   ├── Header.jsx              ← Sticky glass-morphism navigation bar
        │   ├── Footer.jsx              ← 4-column site footer
        │   ├── ScrollToTop.jsx         ← Auto-scroll utility on route change
        │   └── ui/                     ← Decorative / advanced UI primitives
        │       ├── BackgroundGradient.jsx  ← Animated gradient border wrapper
        │       ├── CardHoverEffect.jsx     ← Grid with animated hover cards
        │       └── Spotlight.jsx           ← SVG spotlight glow effect
        │
        ├── data/                       ← Static content data files
        │   ├── portfolioData.jsx       ← 6 portfolio companies (with JSX content)
        │   ├── insightsData.jsx        ← 6 research articles (with JSX content)
        │   └── portfolio.js            ← Simplified portfolio data (legacy reference)
        │
        ├── layout/
        │   └── Layout.jsx              ← Page wrapper: Header + <Outlet> + Footer
        │
        ├── lib/
        │   └── utils.js                ← cn() utility (clsx + tailwind-merge)
        │
        └── pages/                      ← Full page components
            ├── Home.jsx                ← Landing page
            ├── Partnerships.jsx        ← Investment philosophy page
            ├── Portfolio.jsx           ← Portfolio company grid with filters
            ├── PortfolioArticle.jsx    ← Individual company detail page
            ├── Insights.jsx            ← Research blog listing page
            ├── InsightArticle.jsx      ← Full research article page
            ├── Contact.jsx             ← 3-step pitch submission form
            ├── PrivacyPolicy.jsx       ← Privacy policy legal page
            └── TermsOfService.jsx      ← Terms of service legal page
```

---

## 3. UI/UX Design System

### Design Philosophy

TR Capital's design language is built around three principles:

1. **Premium Restraint** — Every element earns its space. Like Stripe's marketing site or Ramp's dashboard, TR Capital uses whitespace as a design element. Nothing is cluttered. Typography leads, color accents.
2. **Data-Focused Hierarchy** — Information has clear visual weight. Headlines are bold and large. Supporting text recedes. CTAs are obvious. Users should never ask "what do I do next?"
3. **Confident Motion** — Animations confirm actions and guide attention. They are never gratuitous. Framer Motion is used for entrance animations, hover states, and step transitions — always with short durations (200–400ms).

The overall feel should evoke **trust, sophistication, and forward momentum** — the emotional brand of a world-class capital allocator.

---

### Color System

All colors are defined as CSS custom properties in `src/index.css` using Tailwind v4's `@theme` block.

#### Primary Colors

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#0A0F1E` | Deepest backgrounds, hero sections (near-black navy) |
| `--color-primary-light` | `#111827` | Card backgrounds, sidebar |
| `--color-surface` | `#1A2236` | Elevated surfaces, modals |
| `--color-surface-hover` | `#1E2A42` | Hovered surface state |

#### Accent Colors (Gold & Teal Palette for TR Capital)

| Token | Hex | Usage |
|---|---|---|
| `--color-accent-gold` | `#D4AF37` | Primary brand accent — headlines, CTAs, badges |
| `--color-accent-gold-light` | `#F0D060` | Hover state for gold elements |
| `--color-accent-teal` | `#0D9488` | Secondary accent — links, highlights, tags |
| `--color-accent-teal-light` | `#14B8A6` | Hover state for teal elements |
| `--color-accent-violet` | `#7C3AED` | Tertiary accent — graphs, special callouts |

#### Text Colors

| Token | Hex | Usage |
|---|---|---|
| `--color-text-primary` | `#F1F5F9` | Primary text on dark backgrounds |
| `--color-text-secondary` | `#94A3B8` | Secondary / muted text |
| `--color-text-muted` | `#64748B` | Placeholder text, captions |
| `--color-text-inverse` | `#0A0F1E` | Text on light/gold backgrounds |

#### Background Colors

| Token | Hex | Usage |
|---|---|---|
| `--color-bg-base` | `#0A0F1E` | Page background |
| `--color-bg-card` | `#111827` | Card backgrounds |
| `--color-bg-input` | `#1A2236` | Input field backgrounds |
| `--color-bg-muted` | `#0F172A` | Subtle section separators |

#### Gradients

| Name | Definition | Usage |
|---|---|---|
| Hero Gradient | `linear-gradient(135deg, #0A0F1E 0%, #1A2236 50%, #0A0F1E 100%)` | Homepage hero background |
| Gold Gradient | `linear-gradient(135deg, #D4AF37, #F0D060)` | CTA buttons, highlight text |
| Teal Gradient | `linear-gradient(135deg, #0D9488, #14B8A6)` | Tag badges, secondary buttons |
| Card Glow | `radial-gradient(ellipse at top, rgba(212,175,55,0.15), transparent 70%)` | Card hover overlay |
| Mesh Background | Multiple radial gradients layered | Hero section depth |

#### Light Mode Note
TR Capital uses a **dark-first** design. Light mode is not implemented in this version. The base page background is the deep navy `#0A0F1E`.

---

### Typography

#### Font Families

```css
--font-display: "Inter", "SF Pro Display", system-ui, -apple-system, sans-serif;
--font-body: "Inter", "SF Pro Text", system-ui, -apple-system, sans-serif;
--font-mono: "JetBrains Mono", "Fira Code", "Cascadia Code", monospace;
```

**Inter** is loaded via Google Fonts CDN with weights 300, 400, 500, 600, 700, 800.

#### Type Scale

| Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `text-display-2xl` | 72px / 4.5rem | 800 | 1.05 | Hero headline (desktop) |
| `text-display-xl` | 56px / 3.5rem | 700 | 1.1 | Section heroes |
| `text-display-lg` | 48px / 3rem | 700 | 1.1 | Page titles |
| `text-display-md` | 36px / 2.25rem | 700 | 1.2 | Section headers |
| `text-display-sm` | 28px / 1.75rem | 600 | 1.3 | Card titles, sub-headers |
| `text-body-xl` | 20px / 1.25rem | 400 | 1.6 | Lead paragraphs |
| `text-body-lg` | 18px / 1.125rem | 400 | 1.7 | Body text |
| `text-body-md` | 16px / 1rem | 400 | 1.6 | Default body |
| `text-body-sm` | 14px / 0.875rem | 400 | 1.5 | Secondary text, captions |
| `text-body-xs` | 12px / 0.75rem | 500 | 1.4 | Labels, badges, metadata |
| `text-mono` | 13px / 0.8125rem | 400 | 1.5 | Code blocks, technical text |

---

### Spacing System

TR Capital uses Tailwind's default 4px base unit with the following semantic aliases:

| Token | Value | Use Case |
|---|---|---|
| `space-1` | 4px | Icon gaps, tight spacing |
| `space-2` | 8px | Between related items |
| `space-3` | 12px | Component internal padding |
| `space-4` | 16px | Standard padding |
| `space-5` | 20px | Card padding (compact) |
| `space-6` | 24px | Card padding (standard) |
| `space-8` | 32px | Section internal spacing |
| `space-10` | 40px | Between components |
| `space-12` | 48px | Section top/bottom padding |
| `space-16` | 64px | Large section breaks |
| `space-20` | 80px | Hero section vertical padding |
| `space-24` | 96px | Major section separators |
| `space-32` | 128px | Full-section padding (desktop) |

---

### Component Design Specifications

#### Buttons

**Primary Button** (`.btn-primary`)
- Background: Gold gradient (`#D4AF37` → `#F0D060`)
- Text: `#0A0F1E` (dark, inverse)
- Font: 15px, weight 600, letter-spacing 0.02em
- Padding: 12px 28px
- Border radius: 8px
- Hover: Scale 1.02, shadow `0 0 24px rgba(212,175,55,0.4)`
- Active: Scale 0.98
- Transition: 150ms ease-out
- Disabled: 50% opacity, no-pointer-events

**Secondary Button** (`.btn-secondary`)
- Background: Transparent
- Border: 1px solid `rgba(212,175,55,0.4)`
- Text: `#D4AF37`
- Font: 15px, weight 500
- Padding: 11px 27px (1px less for border)
- Border radius: 8px
- Hover: Border color `#D4AF37`, background `rgba(212,175,55,0.08)`
- Transition: 150ms ease-out

**Ghost Button** (`.btn-ghost`)
- Background: Transparent
- Text: `#94A3B8`
- No border
- Hover: Text `#F1F5F9`, background `rgba(255,255,255,0.05)`
- Used for: Back buttons, inline text actions

**Icon Button** (`.btn-icon`)
- 40px × 40px square, border radius: 8px
- Background: `rgba(255,255,255,0.05)`
- Hover: Background `rgba(255,255,255,0.1)`
- Used for: Mobile menu toggle, close buttons

---

#### Cards (`.card-premium`)
- Background: `#111827`
- Border: `1px solid rgba(255,255,255,0.06)`
- Border radius: 16px
- Padding: 24px
- Box shadow: `0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2)`
- Hover state: Border `rgba(212,175,55,0.2)`, box shadow adds gold glow `0 0 0 1px rgba(212,175,55,0.1), 0 16px 48px rgba(0,0,0,0.4)`
- Transition: 200ms ease-out on all properties

**Portfolio Company Card**
- Has sector badge (top-left), company name, description
- Hover: Entire card lifts (translateY -4px) + gold glow border
- Bottom: Company logo + "Read more →" link

**Insight Article Card**
- Has tag badge (colored by category), date + read time metadata
- Title (2 lines max, ellipsis), excerpt (3 lines max)
- Bottom: Author avatar or publication date
- Hover: Image scales to 1.05 (overflow hidden on wrapper)

---

#### Tables
Not used in current TR Capital (all data is card-based). If added in future admin panel:
- Background: `#111827`
- Header row: `#1A2236`, text `#94A3B8`, uppercase, 12px, weight 600
- Row separator: `1px solid rgba(255,255,255,0.04)`
- Row hover: `rgba(212,175,55,0.04)` background
- Cell padding: 14px 16px
- Border radius on wrapper: 12px

---

#### Inputs (`.input-field`)
- Background: `#1A2236`
- Border: `1px solid rgba(255,255,255,0.1)`
- Text: `#F1F5F9`, size 15px
- Placeholder text: `#64748B`
- Padding: 12px 16px
- Border radius: 10px
- Focus state: Border `rgba(212,175,55,0.5)`, ring `0 0 0 3px rgba(212,175,55,0.1)`, no outline
- Error state: Border `rgba(239,68,68,0.6)`, ring `0 0 0 3px rgba(239,68,68,0.1)`
- Transition: 150ms ease-out

**Textarea** — Same as input, height 120px, resize: vertical

**Select Dropdown**
- Same styling as input
- Custom chevron icon (Lucide `ChevronDown`) positioned right
- Options styled with dark background `#1A2236`

**Label**
- Text: `#94A3B8`, size 13px, weight 500, uppercase, letter-spacing 0.06em
- Margin-bottom: 8px

---

#### Modals
Not present in current TR Capital. If implemented:
- Backdrop: `rgba(0,0,0,0.7)` with blur(8px)
- Panel: `#111827`, border `rgba(255,255,255,0.08)`, border radius 16px, padding 32px
- Max width: 480px (sm), 640px (md), 800px (lg)
- Close button: Top-right, ghost icon button
- Animation: Scale from 0.95 + fade in (200ms)

---

#### Toasts / Notifications
- Position: Bottom-right, stacked
- Background: `#1A2236`, border-left 3px solid (green/red/gold depending on type)
- Text: `#F1F5F9`, size 14px
- Success: Border `#10B981`
- Error: Border `#EF4444`
- Warning: Border `#F59E0B`
- Width: 320px max
- Auto-dismiss: 4 seconds
- Animation: Slide in from right, fade out

---

#### Badge / Tags
- Font: 11px, weight 600, uppercase, letter-spacing 0.08em
- Padding: 4px 10px
- Border radius: 20px (pill)
- Color variants:
  - Gold: `rgba(212,175,55,0.15)` background, `#D4AF37` text
  - Teal: `rgba(13,148,136,0.15)` background, `#14B8A6` text
  - Violet: `rgba(124,58,237,0.15)` background, `#A78BFA` text
  - Slate: `rgba(100,116,139,0.15)` background, `#94A3B8` text

---

### Layout System

#### Container

```css
.container-custom {
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 24px;
  padding-right: 24px;
}

@media (min-width: 768px) {
  .container-custom {
    padding-left: 40px;
    padding-right: 40px;
  }
}

@media (min-width: 1280px) {
  .container-custom {
    padding-left: 64px;
    padding-right: 64px;
  }
}
```

#### Grid System
- Default: 12-column grid basis via Tailwind's grid utilities
- Common layouts:
  - Portfolio cards: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, gap 24px
  - Insights cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, gap 24px
  - Philosophy 2-col: `grid-cols-1 lg:grid-cols-2`, gap 64px
  - Footer: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`, gap 48px

#### Header / Navbar Behavior

The Header is `position: fixed, top: 0, width: 100%, z-index: 50`.

**Default state (top of page):**
- Background: Transparent
- No border

**Scrolled state (triggered when `window.scrollY > 20`):**
- Background: `rgba(10,15,30,0.8)` (dark navy at 80% opacity)
- Backdrop filter: `blur(20px) saturate(180%)`
- Border bottom: `1px solid rgba(255,255,255,0.08)`
- Transition: 300ms ease

This is the **glass-morphism header effect**, defined as `.glass-header` in CSS.

#### Sidebar Behavior
No sidebar in TR Capital. All navigation is top-header based.

---

## 4. Full Feature Breakdown

### Feature 1: Homepage (`/`)

**Purpose:** The landing page. Converts visitors into pitch submitters and portfolio/insights readers. Establishes TR Capital's brand identity and credibility.

**UI Behavior:**
The page is divided into 4 distinct sections:

1. **Hero Section**
   - Full-viewport-height (`min-h-screen`) dark navy background with mesh gradient overlay
   - Centered headline: Large display text (e.g., "Capital for Builders of Tomorrow")
   - Subheadline: 1-2 lines of supporting copy explaining the fund's thesis
   - Two CTAs: "Pitch Your Startup" (primary gold button → `/contact-us`) and "View Portfolio" (secondary → `/portfolio`)
   - Decorative: Spotlight SVG effect radiating from behind the headline, subtle animated gradient
   - Animation: Elements fade in and slide up on mount using Framer Motion `motion.div` with staggered delays

2. **Value Propositions Section**
   - Heading: "Why Founders Choose TR Capital"
   - 3-column card grid (1-col on mobile)
   - Each card has: icon (Lucide), title, 2-3 line description
   - Cards: "Long-term Partnership", "Deep Sector Focus", "Founder-First Approach"
   - Animation: Cards animate in with staggered fade-up as they enter the viewport (Framer Motion `whileInView`)

3. **Latest Insights Preview Section**
   - Heading: "Latest Research" with link "View All →" to `/insights`
   - 3 most recent insight cards from `insightsData`
   - Cards display: tag badge, date, title, 2-line excerpt
   - Hover: Card lifts and border glows gold

4. **CTA Section**
   - Background: Subtle gradient differentiation from body
   - Large centered headline: "Ready to Build the Future?"
   - Sub-copy: 1 line
   - Single CTA: "Submit Your Pitch" → `/contact-us`

**Backend Logic:** None. All data is static from `insightsData.jsx`.

**Data Flow:**
- Home page imports last 3 items from `insightsData` array directly
- No API calls

**Edge Cases:**
- If fewer than 3 insights exist, render only available items (no empty card slots)
- All animations are skip-safe (reduced-motion media query via Framer Motion's `useReducedMotion`)

---

### Feature 2: Partnerships Page (`/partnerships`)

**Purpose:** Explains TR Capital's investment philosophy, criteria, and sector focus to founders evaluating whether TR Capital is the right investor.

**UI Behavior:**

1. **Page Header**
   - Dark hero section, non-full-height (~50vh)
   - Title: "Our Investment Philosophy"
   - Sub-copy: 2-3 line summary of investment approach

2. **Philosophy Section**
   - 2-column grid (1-col on mobile): Left is descriptive text, right is a list of philosophy "pillars"
   - Each pillar: icon + title + 1-line description
   - Example pillars: "Invest at Seed", "Back unconventional teams", "Support through Series B"

3. **Sector Focus ("Where We Play") Section**
   - Heading: "Sectors We Back"
   - 6 sector cards in a 2×3 or 3×2 grid
   - Sectors: B2B SaaS, Fintech, Consumer, Deep Tech, Healthcare, AI/ML
   - Each card: icon + sector name + 1-line description
   - Hover: gold accent border appears

**Backend Logic:** None. All content is static JSX.

**Data Flow:** Fully static. No API calls, no data files.

**Edge Cases:** None (fully static page).

---

### Feature 3: Portfolio Page (`/portfolio`)

**Purpose:** Showcases all portfolio companies. Allows visitors to filter by sector to find relevant investments.

**UI Behavior:**

1. **Page Header**
   - Title: "Our Portfolio"
   - Sub-copy: Brief description of portfolio size and focus

2. **Filter Bar**
   - Horizontal row of filter buttons: "All" + one button per unique sector
   - Sectors are dynamically extracted from `portfolioData` array (deduplication via Set)
   - Active filter: Gold background, dark text
   - Inactive filter: Transparent background, teal border, secondary text
   - Hover on inactive: Border turns gold

3. **Portfolio Grid**
   - `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, gap 24px
   - Each company card shows:
     - Sector badge (top of card)
     - Company logo (image asset)
     - Company name (display text, weight 600)
     - 2-3 line description
     - Footer row: "Read More →" link to `/portfolio/:slug`
   - Filter changes trigger Framer Motion `AnimatePresence` for card exit/enter animations
   - Filtered cards re-render with staggered fade-in

4. **Currently 6 companies:**
   - Trigrexam (EdTech)
   - Skillinabox (EdTech)
   - Blup (DevTools)
   - PrepBytes (EdTech)
   - EventBeep (Social Platform)
   - ExtraaEdge (B2B SaaS)

**Backend Logic:** None.

**Data Flow:**
- Imports `portfolioData` from `src/data/portfolioData.jsx`
- `useState` manages `activeFilter` (default: `"All"`)
- `filteredData` is computed: if `activeFilter === "All"` return all, else filter by `sector`

**Edge Cases:**
- If a sector has 0 companies after filter (shouldn't happen since sectors come from data), show empty state: "No companies in this sector yet."
- If portfolio data is empty, show a full-width empty state with CTA to contact page

---

### Feature 4: Portfolio Detail Page (`/portfolio/:slug`)

**Purpose:** Deep-dive article page for each individual portfolio company, explaining the investment thesis and company story.

**UI Behavior:**

1. **Back Navigation**
   - Top-left: "← Back to Portfolio" link to `/portfolio`

2. **Article Header**
   - Sector badge
   - Company name as large heading
   - Meta: investment date, article read time
   - Optional: company website external link button

3. **Banner Image**
   - Full-width image associated with the company (from data file)

4. **Article Content**
   - Long-form JSX content
   - Structure: Multiple `<p>`, `<h2>`, `<h3>`, `<ul>`, `<li>` elements
   - Trigrexam has fully written content; others have a default placeholder layout

5. **Default Layout (no custom content)**
   - Shows company name, sector, description
   - CTA to visit company website

**Backend Logic:** None.

**Data Flow:**
- `useParams()` extracts `slug` from URL
- Looks up `portfolioData.find(p => p.slug === slug)`
- If not found: render a 404 message ("Company not found") with back link
- Content is JSX defined directly in the data object

**Edge Cases:**
- Unknown slug → render 404-style fallback (not a redirect, just a message)
- Missing image → use CSS fallback background color

---

### Feature 5: Insights Page (`/insights`)

**Purpose:** Lists all research articles published by TR Capital, sorted by most recent first.

**UI Behavior:**

1. **Page Header**
   - Title: "TR Capital Research"
   - Sub-copy: "Insights on markets, technology, and the companies we back"

2. **Article Grid**
   - `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, gap 24px
   - Each card has:
     - Top image (from Unsplash CDN URL or local asset)
     - Tag badge (color-coded by category)
     - Date + read time metadata
     - Title (2 lines max)
     - Excerpt (3 lines max)
   - Link: Entire card is a React Router `<Link>` to `/insights/:slug`

3. **Newsletter CTA (bottom of page)**
   - Full-width section
   - Heading: "Stay Ahead of the Market"
   - Email input + "Subscribe" button
   - Currently non-functional (UI only, no backend subscription logic)

**Currently 6 articles:**
- "The Rise of Vertical SaaS" (Market Trends)
- "Building Culture in Remote Teams" (Talent)
- "India's AI Infrastructure Moment" (Deep Tech)
- "The Series A Playbook" (Fundraising)
- "Fintech's Great Reset" (Fintech)
- "Product-Led Growth at Scale" (Growth)

**Data Flow:**
- Imports `insightsData` from `src/data/insightsData.jsx`
- Renders all articles, no filtering (unlike portfolio)

**Edge Cases:**
- Image load failure: CSS fallback gradient background
- Empty insightsData: Show empty state with message

---

### Feature 6: Insight Article Page (`/insights/:slug`)

**Purpose:** Full-length article page for each research piece.

**UI Behavior:**

1. **Back Navigation**
   - "← Back to Research" link

2. **Article Header**
   - Tag badge (colored)
   - Title (large, display text)
   - Date + read time metadata

3. **Hero Image**
   - Full-width, 400px height, `object-fit: cover`

4. **Article Body**
   - Long-form JSX: paragraphs, headings, bullet lists
   - Typography: body text 18px, line-height 1.8
   - `<h2>` headings: 24px, weight 700, gold color
   - `<ul>/<li>` styled with custom gold bullet markers

5. **Newsletter Signup (bottom)**
   - Same component as Insights page bottom CTA

**Data Flow:**
- `useParams()` extracts `slug`
- `insightsData.find(a => a.slug === slug)` lookup
- Not found → 404 fallback message

---

### Feature 7: Contact / Pitch Form (`/contact-us`)

**Purpose:** The primary conversion point. Entrepreneurs submit their startup pitch to TR Capital for review.

**UI Behavior:**

The page is split into two halves on desktop (2-column), stacked on mobile:
- **Left half:** Multi-step pitch form
- **Right half:** Google Maps embed showing office location + info card

**Multi-Step Form (3 Steps):**

Progress bar at top shows current step (1/3, 2/3, 3/3) with animated fill.

**Step 1 — Founder Info**
- Full Name (text input, required)
- Email (email input, required)
- LinkedIn Profile URL (text input, required)
- "Next →" button

**Step 2 — Company Info**
- Company Name (text input, required)
- Sector (select dropdown, required)
  - Options: B2B SaaS, Fintech, EdTech, HealthTech, Consumer, Deep Tech, AI/ML, Other
- "← Back" + "Next →" buttons

**Step 3 — Pitch Details**
- Problem / Market Gap (textarea, required)
- Your Solution (textarea, required)
- Pitch Deck Link (URL input, required, e.g. Google Drive or Notion)
- "← Back" + "Submit Pitch" button

**Success State:**
After successful submission, the form area is replaced with a success confirmation:
- Green checkmark icon
- "Pitch Received!" heading
- Sub-text: "We'll review your submission and be in touch within 7 business days."

**Validation:**
- Each step validates its own fields before allowing "Next"
- If a required field is empty: red border on input + error message below field
- Email field: basic format validation (`@` and `.` check)
- URL field: basic format check (starts with `http`)

**Animation:**
- Step transitions use Framer Motion `AnimatePresence` with exit (slide left) and enter (slide right from right) animations
- Duration: 300ms, ease-out

**Backend Logic:**
1. On "Submit Pitch": `setIsSubmitting(true)` → `isSubmitting` shows spinner on button
2. `fetch(${VITE_API_URL}/api/contact, { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(formData) })`
3. Response 201 → `setIsSuccess(true)` → show success screen
4. Response error → show inline error: "Something went wrong. Please try again."
5. `setIsSubmitting(false)` in finally block

**Data Flow:**
```
User fills form → Client-side validation → fetch POST to /api/contact
→ Express receives JSON → new Contact(body).save() → MongoDB Atlas
→ 201 response → Client shows success state
```

**Edge Cases:**
- Network offline: fetch throws → catch block shows error message
- Duplicate submission: No deduplication (by design — each submission is a new document)
- Form data persists across step navigation (all steps share one `formData` state object)
- Back navigation: Step decrements but formData is preserved

---

### Feature 8: Admin Panel

**Not implemented** in the current codebase. There is no admin dashboard, no login, no ability to view submissions from the frontend.

To view pitch submissions, a developer must query MongoDB Atlas directly via the Atlas UI or CLI:
```
db.contacts.find({}).sort({ createdAt: -1 })
```

**Future admin panel** (not in scope for rebuild, but documented for reference):
- Protected route behind basic auth or JWT
- Table of all submissions (sortable by date)
- Status field on Contact model (e.g., "new", "reviewed", "declined", "in-talks")
- Email notification to fund team on new submission

---

### Feature 9: Notifications

**Not implemented** in the current version. There is no real-time notification system, no WebSockets, no push notifications.

The only "notification" is the inline success/error state within the Contact form, which is a UI state change (not a notification system).

---

### Feature 10: Privacy Policy (`/privacy-policy`)

**Purpose:** Legal compliance. Documents data collection and usage practices.

**UI Behavior:**
- Full-page article layout
- Table of Contents (optional, not currently linked)
- 11 sections covering: Information Collection, Data Use, Cookies, Data Sharing, Security, Data Retention, User Rights, Third-Party Services, Children's Privacy, Policy Changes, Contact Information
- Contact email: info@trcapital.in (renamed from iefund.in)

**Backend Logic:** None. Fully static page.

---

### Feature 11: Terms of Service (`/terms-of-service`)

**Purpose:** Legal compliance for website usage.

**Structure:** 11 sections covering: Acceptance of Terms, Eligibility, User Responsibilities, Intellectual Property, Prohibited Activities, Limitation of Liability, Indemnification, Governing Law, Dispute Resolution, Changes to Terms, Contact Information.

**Backend Logic:** None. Fully static page.

---

## 5. Database Schema

### Collection: `contacts`

This is the **only** MongoDB collection in TR Capital.

**Purpose:** Stores every startup pitch submission received via the `/contact-us` form.

**Mongoose Schema Definition** (`/backend/models/Contact.js`):

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Auto | MongoDB primary key, auto-generated |
| `fullName` | String | Yes | Founder's full legal name |
| `email` | String | Yes | Founder's email address for correspondence |
| `linkedin` | String | Yes | LinkedIn profile URL of the founder |
| `companyName` | String | Yes | Name of the startup |
| `sector` | String | Yes | Startup's primary sector (from predefined list) |
| `problemGap` | String | Yes | Description of the problem/market gap being addressed |
| `solution` | String | Yes | Description of the proposed solution |
| `deckLink` | String | Yes | URL to pitch deck (Google Drive, Notion, etc.) |
| `createdAt` | Date | No | Timestamp of submission — defaults to `Date.now` |

**Relationships:** None. Single flat collection with no foreign keys or references.

**Indexing Suggestions:**
- `createdAt`: Descending index for efficient latest-first queries
  ```
  db.contacts.createIndex({ createdAt: -1 })
  ```
- `email`: Index for deduplication checks (if implemented)
  ```
  db.contacts.createIndex({ email: 1 })
  ```
- `sector`: Index for filtered admin queries (if admin panel is built)
  ```
  db.contacts.createIndex({ sector: 1 })
  ```

**Sample Document:**
```json
{
  "_id": "64f2b3a1e4b0c1d2e3f4a5b6",
  "fullName": "Priya Sharma",
  "email": "priya@startupxyz.com",
  "linkedin": "https://linkedin.com/in/priyasharma",
  "companyName": "StartupXYZ",
  "sector": "Fintech",
  "problemGap": "SMEs in India lack access to working capital without collateral...",
  "solution": "An AI-powered credit scoring and instant loan disbursement platform...",
  "deckLink": "https://drive.google.com/file/d/abc123/view",
  "createdAt": "2024-09-03T10:23:45.000Z"
}
```

**Schema Validation:** All fields except `createdAt` have `required: true`. Mongoose will reject documents missing any required field and return a 500 error (which the frontend surfaces as a generic submission error).

---

## 6. API Structure

### Base URL
- Development: `http://localhost:5000`
- Production: Set via `VITE_API_URL` environment variable

### Endpoints

---

#### `GET /`

**Purpose:** Health check to verify the API server is running.

**Authentication:** None

**Request:**
- Method: `GET`
- Body: None
- Headers: None required

**Response:**
```
Status: 200 OK
Content-Type: text/plain
Body: "TR Capital API is running"
```

**Error Responses:** None (returns 200 or connection refused)

---

#### `POST /api/contact`

**Purpose:** Accepts and persists a startup pitch submission from the contact form.

**Authentication:** None (public endpoint)

**Request:**
- Method: `POST`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "fullName": "string (required)",
  "email": "string (required)",
  "linkedin": "string (required)",
  "companyName": "string (required)",
  "sector": "string (required)",
  "problemGap": "string (required)",
  "solution": "string (required)",
  "deckLink": "string (required)"
}
```

**Success Response:**
```json
Status: 201 Created
Content-Type: application/json
{
  "message": "Contact saved successfully"
}
```

**Error Response:**
```json
Status: 500 Internal Server Error
Content-Type: application/json
{
  "error": "[Mongoose validation or database error message]"
}
```

**Server-side Logic:**
1. Express receives JSON body (parsed by `express.json()` middleware)
2. Creates new `Contact` Mongoose document from `req.body`
3. Calls `contact.save()` (async/await)
4. On success: `res.status(201).json({ message: "Contact saved successfully" })`
5. On error: `res.status(500).json({ error: err.message })`

**CORS Policy:** All origins allowed (`cors()` with default config — accepts any origin)

---

## 7. Core Functional Logic

### 1. Portfolio Sector Filtering

**Location:** `src/pages/Portfolio.jsx`

**Algorithm:**
1. Import full `portfolioData` array
2. Extract unique sectors: `[...new Set(portfolioData.map(p => p.sector))]`
3. Prepend "All" to create filter options array
4. `filteredData` computation:
   ```
   if (activeFilter === "All") → return portfolioData
   else → return portfolioData.filter(p => p.sector === activeFilter)
   ```
5. `filteredData` is used as the grid source
6. When filter changes, Framer Motion `AnimatePresence` with `key={activeFilter}` triggers exit/enter animations

### 2. Multi-Step Form Logic

**Location:** `src/pages/Contact.jsx`

**State variables:**
- `step: number` — Current step (1, 2, or 3)
- `formData: object` — All field values persisted across steps
- `errors: object` — Per-field error messages
- `isSubmitting: boolean` — True while API call is in flight
- `isSuccess: boolean` — True after successful submission

**Step validation before advancing:**
```
Step 1 validates: fullName, email, linkedin
Step 2 validates: companyName, sector
Step 3 validates: problemGap, solution, deckLink (then submits)
```

For each validated field:
- If empty string (after trim): add to `errors` object
- If email: also check `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` regex
- If deckLink: also check `/^https?:\/\/.+/` regex

If any errors exist → do not advance step, render error messages under fields.
If no errors → `setStep(step + 1)` or submit.

**Form data persistence:**
`setFormData(prev => ({ ...prev, [fieldName]: value }))` — partial updates preserve all other fields.

**Submission flow:**
1. `setIsSubmitting(true)`
2. `fetch(API_URL/api/contact, POST, JSON.stringify(formData))`
3. If `response.ok` → `setIsSuccess(true)`
4. If `!response.ok` → set submission-level error message state
5. `catch` → set network error message
6. `finally` → `setIsSubmitting(false)`

### 3. Slug-Based Article Lookup

**Used in:** `PortfolioArticle.jsx`, `InsightArticle.jsx`

**Logic:**
1. `const { slug } = useParams()`
2. `const article = dataArray.find(item => item.slug === slug)`
3. If `!article`: render fallback "Not found" UI — **do not redirect**, just show a message with a back link
4. If `article`: render full article layout using article's data fields

**Slug format:** lowercase, hyphenated (e.g., `"the-rise-of-vertical-saas"`, `"trigrexam"`)

### 4. `cn()` Utility

**Location:** `src/lib/utils.js`

```
cn(...inputs) → twMerge(clsx(inputs))
```

- `clsx` handles conditional class logic (arrays, objects, falsy filtering)
- `tailwind-merge` resolves conflicting Tailwind classes intelligently (e.g., `px-4 px-8` → `px-8`)
- Used everywhere components accept a `className` prop for external overrides

### 5. Glass Header Scroll Behavior

**Location:** `src/components/Header.jsx`

**Logic:**
1. `useState(false)` — `isScrolled`
2. `useEffect` attaches `window.addEventListener("scroll", handleScroll)` and cleanup `removeEventListener`
3. `handleScroll`: `setIsScrolled(window.scrollY > 20)`
4. Header `className`: conditionally applies `.glass-header` class when `isScrolled === true`

### 6. Mobile Menu Toggle

**Location:** `src/components/Header.jsx`

**Logic:**
- `useState(false)` — `isMobileMenuOpen`
- Hamburger icon button: `onClick` toggles state
- Mobile menu panel: conditionally rendered with Framer Motion `AnimatePresence` + height/opacity animation
- Close on nav link click: each nav link's `onClick` calls `setIsMobileMenuOpen(false)`
- Close on outside click: `useEffect` adds document click listener (optional improvement)

### 7. ScrollToTop Behavior

**Location:** `src/components/ScrollToTop.jsx`

**Logic:**
```
const { pathname } = useLocation()
useEffect(() => { window.scrollTo(0, 0) }, [pathname])
```

Placed inside `<Layout>` wrapping `<Outlet>`. Fires on every route change.

### 8. Error Handling Strategy

**Frontend:**
- Form validation errors: Inline under each field
- API errors: Inline above submit button
- 404 slug lookups: Inline fallback message in page body
- No global error boundary currently (addition recommended)

**Backend:**
- All async operations in `try/catch`
- Generic 500 responses (error message exposed — see Security section for improvement)
- No request body validation beyond Mongoose schema

---

## 8. User Flows

### Flow 1: Founder Submits Startup Pitch

```
1. Founder lands on trcapital.in (Homepage)
2. Reads hero section → clicks "Pitch Your Startup" CTA
3. Arrives at /contact-us
4. Sees 2-column layout: Form on left, Map on right
5. Step 1: Enters Full Name, Email, LinkedIn → clicks "Next →"
   - If validation fails: Sees red borders + error messages under fields
   - If validation passes: Form animates to Step 2
6. Step 2: Enters Company Name, selects Sector → clicks "Next →"
   - Same validation flow
7. Step 3: Enters Problem/Gap description, Solution, Deck URL → clicks "Submit Pitch"
   - Button shows spinner (isSubmitting)
   - API call fires to POST /api/contact
   - On success: Form replaced by success confirmation screen
   - On failure: Error message appears, form stays on Step 3
8. [MongoDB Atlas]: New document created in contacts collection
```

### Flow 2: Investor / Visitor Browses Portfolio

```
1. Visitor arrives at Homepage
2. Clicks "View Portfolio" from Hero CTA — OR — clicks "Portfolio" in nav
3. Arrives at /portfolio
4. Sees all 6 companies in a grid
5. (Optional) Clicks a sector filter button — grid animates to show filtered results
6. Clicks "Read More →" on a company card
7. Arrives at /portfolio/:slug (e.g., /portfolio/trigrexam)
8. Reads full company article
9. Clicks "← Back to Portfolio" to return to grid
```

### Flow 3: Visitor Reads Research Insights

```
1. Visitor arrives at Homepage
2. Sees 3 insight preview cards in "Latest Research" section
3. Clicks "View All →" link — OR — clicks on an insight card
4. If "View All →": Arrives at /insights — sees all 6 articles in a grid
5. Clicks an article card
6. Arrives at /insights/:slug
7. Reads full article
8. Bottom of article: Newsletter signup section (currently UI-only)
9. Clicks "← Back to Research" to return to insights listing
```

### Flow 4: Visitor Explores Partnership Criteria

```
1. Visitor clicks "Partnerships" in navigation
2. Arrives at /partnerships
3. Reads investment philosophy and fund pillars
4. Scrolls to "Sectors We Back" section
5. Identifies relevant sector
6. Scrolls further (or uses nav) to reach /contact-us
7. Submits pitch (Flow 1)
```

---

## 9. Responsiveness

### Breakpoints

Using Tailwind's default responsive breakpoints:

| Prefix | Min Width | Target Device |
|---|---|---|
| (default) | 0px | Mobile (320px–767px) |
| `sm:` | 640px | Large mobile / small tablet |
| `md:` | 768px | Tablet portrait |
| `lg:` | 1024px | Tablet landscape / small desktop |
| `xl:` | 1280px | Desktop |
| `2xl:` | 1536px | Large desktop / ultra-wide |

### Mobile Layout Behavior (< 768px)

- **Header:** Hamburger menu replaces horizontal nav links. Logo stays left. Toggle button right. Animated dropdown menu appears below header when open.
- **Hero:** Display text scales down from 72px to ~36px. CTAs stack vertically.
- **Portfolio Grid:** 1-column layout. Filter buttons scroll horizontally (overflow-x: auto, no-scrollbar).
- **Insights Grid:** 1-column layout.
- **Contact Page:** Map is hidden on mobile. Form takes full width. Steps remain visible.
- **Footer:** 2-column layout (brand + links), then 1-column on very small screens.
- **Partnerships:** Single column — philosophy cards stack vertically.

### Tablet Layout Behavior (768px–1023px)

- **Header:** Horizontal nav appears (hamburger hidden).
- **Portfolio Grid:** 2-column layout.
- **Insights Grid:** 2-column layout.
- **Contact Page:** Map shown in stacked layout below form (not side-by-side).
- **Footer:** 2×2 grid layout.

### Desktop Layout Behavior (1024px+)

- **Header:** Full horizontal nav with all links visible.
- **Portfolio Grid:** 3-column layout.
- **Insights Grid:** 3-column layout.
- **Contact Page:** Full 2-column side-by-side layout (form | map).
- **Footer:** 4-column grid.
- **Partnerships:** 2-column layout for philosophy section.

### Container Width Strategy

- Max content width: 1200px, centered, with responsive horizontal padding (24px mobile → 40px tablet → 64px desktop)
- Full-bleed background sections (hero, CTA): `width: 100%` with inner `.container-custom`

---

## 10. UI Interactions & Micro-Animations

### Framer Motion Usage Patterns

All animations use **Framer Motion 12**. Core patterns used throughout:

**1. Fade-Up on Mount (Page Entry)**
```
initial: { opacity: 0, y: 30 }
animate: { opacity: 1, y: 0 }
transition: { duration: 0.5, ease: "easeOut" }
```
Used on: Hero section, page headers, article titles

**2. Staggered Children (Grid Cards)**
```
Parent: variants with staggerChildren: 0.1
Child: opacity 0→1, y 20→0, duration 0.4
```
Used on: Portfolio grid, Insights grid, Value proposition cards

**3. Scroll-Triggered Animations**
```
whileInView: { opacity: 1, y: 0 }
initial: { opacity: 0, y: 40 }
viewport: { once: true, margin: "-50px" }
transition: { duration: 0.5 }
```
Used on: Value propositions section, sector cards, philosophy section

**4. Form Step Transitions**
```
Step exit: { x: -40, opacity: 0 }
Step enter: { x: 40, opacity: 0 } → { x: 0, opacity: 1 }
Duration: 0.3s, ease: easeOut
```
Used in: Contact form multi-step (wrapped in AnimatePresence)

**5. Hover Animations (Framer Motion)**
```
whileHover: { scale: 1.02 }
whileTap: { scale: 0.98 }
```
Used on: Primary buttons

### CSS Transition Hover States

**Cards:**
- Transform: `translateY(-4px)` on hover
- Box shadow: enhanced on hover
- Border color: transitions to gold tint
- Transition: `all 200ms ease-out`

**Nav Links:**
- Color: `#94A3B8` → `#D4AF37` on hover
- Optional: Underline scales in from left

**Filter Buttons:**
- Background and text color transition, 150ms

**Footer Links:**
- Color: `#64748B` → `#94A3B8` on hover

### Loading Skeleton States

Currently not implemented. Recommended addition for future:
- Contact form submit button: Shows spinner SVG inside button during `isSubmitting`
- Insight/portfolio images: Shimmer skeleton while loading (`animate-pulse` background)

### Page Transitions

Currently: Standard React Router navigation (instant DOM swap).

Recommended upgrade: Wrap page content in `AnimatePresence` at root level with `motion.div` fade between routes.

### Spotlight Component

The `Spotlight` component renders an SVG with a radial gradient `fill` animated via Framer Motion. It creates a subtle "glow" effect behind hero content. The fill color and position are configurable via props.

### BackgroundGradient Component

Wraps any `children` in a `div` with an animated CSS `@keyframes` gradient border. The gradient rotates continuously, creating a premium "glowing border" effect. Uses `conic-gradient` under the hood with CSS animation.

---

## 11. Security Practices

### Current Practices

**Environment Variables**
- MongoDB connection URI stored in `/backend/.env`, never hardcoded
- `.env` is in `.gitignore` — never committed to version control
- Frontend uses `VITE_API_URL` to configure API endpoint without hardcoding

**CORS Configuration**
- Backend uses `cors()` middleware with default config (all origins allowed)
- Recommended improvement: Restrict to specific origin in production:
  ```
  cors({ origin: "https://trcapital.in" })
  ```

**Input Validation**
- Mongoose schema requires all fields — malformed requests with missing fields return 500
- Recommended improvement: Add express-validator or Joi for explicit server-side validation before Mongoose
- Frontend validates before submission but server must not trust client validation

**No Sensitive Data on Frontend**
- No API keys, secrets, or credentials are in the frontend codebase
- `VITE_API_URL` is not sensitive (it's the public API endpoint)

**SQL Injection:** Not applicable (MongoDB/Mongoose with schema validation)

**XSS:** 
- React automatically escapes all JSX rendered values
- No `dangerouslySetInnerHTML` is used in the codebase
- Insight/portfolio article content is JSX, not raw HTML strings

**HTTPS:** Not enforced in code — depends on deployment platform. Vercel/Netlify/Render enforce HTTPS automatically.

### Recommended Security Improvements (Not in current codebase)

1. **Rate limiting on `/api/contact`:** Prevent spam with `express-rate-limit`:
   - Max 5 submissions per IP per hour
2. **CORS restriction in production:** Only allow frontend domain
3. **Helmet.js:** Add security headers (X-Content-Type, X-Frame-Options, CSP)
4. **Server-side field validation:** Use Joi or Zod before Mongoose save
5. **Error message sanitization:** Don't expose raw Mongoose error messages to clients — return generic "Submission failed" instead of internal error details
6. **Submission deduplication:** Optionally check for duplicate email submissions within a timeframe

---

## 12. Performance Optimization

### Current Optimizations

**Vite Build Optimizations**
- Code splitting: Automatic per-route chunking via React Router lazy loading (if implemented)
- Tree shaking: Unused code eliminated at build time
- Asset fingerprinting: All static assets get content-hash filenames for cache busting
- Minification: JS (esbuild), CSS (Lightning CSS via Tailwind v4)
- Gzip/Brotli: Enabled by default on Vercel/Netlify

**Tailwind CSS v4 Optimizations**
- Zero config: No separate tailwind.config.js
- Lightning CSS compiler: Faster builds, smaller output
- Automatic purging: Only used classes included in production bundle
- JIT compilation: Exact classes only, no unused variants

**Image Handling**
- Local images in `/assets/` imported directly (Vite handles optimization)
- External images from Unsplash CDN (already optimized, uses CDN caching)
- Recommended addition: `loading="lazy"` attribute on all non-hero images

**Framer Motion**
- Import only needed exports: `import { motion, AnimatePresence } from "framer-motion"` (not default import)
- `once: true` on `whileInView` animations prevents re-triggering on scroll up

### Recommended Additions (Not in current codebase)

1. **React.lazy + Suspense** for route-level code splitting:
   - Each page component loaded on demand
   - Reduces initial bundle significantly
2. **Image optimization:**
   - Convert logos/assets to WebP format
   - Add explicit `width` and `height` to prevent layout shift
   - `loading="lazy"` on below-fold images
3. **Font optimization:**
   - `font-display: swap` on Google Fonts import
   - Preconnect link tag to Google Fonts domain
4. **API response caching:**
   - Currently only one API endpoint (POST contact) — no caching needed
   - If GET endpoints are added (admin API), use `Cache-Control` headers
5. **Bundle analyzer:** Add `rollup-plugin-visualizer` to analyze bundle composition

---

## 13. Edge Cases & Error States

### Empty States

**Portfolio page (no companies after filter):**
- Show centered message: "No companies found in this sector."
- Include a "View All" button to reset filter

**Insights page (no articles):**
- Show centered message: "Research articles coming soon."
- Include "Subscribe to Newsletter" CTA

**Contact form (network offline):**
- Fetch throws `TypeError: Failed to fetch`
- Catch block: `setSubmissionError("Connection failed. Please check your internet and try again.")`
- Message displayed above submit button, form stays on Step 3

### API Failure States

**POST /api/contact returns 500:**
- Frontend displays: "Something went wrong. Please try again later."
- Form data preserved so user doesn't lose their input
- `isSubmitting` reset to false, button re-enabled

**MongoDB connection failure (backend startup):**
- Server logs error but still starts (Express begins listening)
- POST /api/contact will fail with 500 when Mongoose attempts save
- No degraded/fallback behavior — all submissions will fail until DB reconnects

### Invalid URL Slugs

**`/portfolio/nonexistent-company`:**
- `portfolioData.find()` returns `undefined`
- Page renders: "Company not found." message with "← Back to Portfolio" link
- No redirect, no 404 page

**`/insights/nonexistent-article`:**
- Same pattern — "Article not found." with back link

### Form Validation Errors

**Empty required field:**
- Red border (`border-red-500`) applied to the input
- Error message appears below: "This field is required."
- "Next" button disabled or click shows all errors at once

**Invalid email format:**
- Error: "Please enter a valid email address."

**Invalid deck URL:**
- Error: "Please enter a valid URL (starting with http:// or https://)"

**Multiple errors:**
- All fields validated simultaneously when Next/Submit clicked
- All errors shown at once (not one-at-a-time)
- First errored field scrolled into view (if page is long)

### Loading States

**Contact form submission:**
- "Submit Pitch" button text changes to spinner + "Submitting..."
- Button disabled during submission
- All form inputs disabled (pointer-events: none) during submission

**Images loading:**
- Currently no skeleton loader — image simply appears when loaded
- Recommended: `animate-pulse` placeholder div same dimensions as image while loading

---

## 14. Environment Variables

### Backend Variables (`/backend/.env`)

| Variable | Example Value | Required | Description |
|---|---|---|---|
| `MONGO_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/?appName=Cluster0` | Yes | Full MongoDB Atlas connection string including credentials, cluster, and app name |
| `PORT` | `5000` | No | Port for Express server. Defaults to 5000 if not set. Set this for production environments where port assignment differs. |

### Frontend Variables (`/frontend/.env` or Vercel/Netlify env settings)

| Variable | Example Value | Required | Description |
|---|---|---|---|
| `VITE_API_URL` | `http://localhost:5000` (dev) or `https://api.trcapital.in` (prod) | No | Base URL for backend API. Defaults to `http://localhost:5000` in development. Must be set for production deployment. Note: All Vite env vars must be prefixed with `VITE_` to be exposed to browser code. |

### How Environment Variables Are Used

**Backend (`server.js`):**
```
import dotenv from "dotenv"
dotenv.config()
const MONGO_URI = process.env.MONGO_URI
mongoose.connect(MONGO_URI)
```

**Frontend (`Contact.jsx`):**
```
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"
fetch(`${API_URL}/api/contact`, ...)
```

### Security Notes
- Never commit `.env` files — both frontend and backend have `.gitignore` entries
- `VITE_` prefixed variables are **public** and bundled into the frontend — never put secrets in `VITE_` vars
- `MONGO_URI` contains database credentials — treat as a secret, rotate if exposed

---

## 15. Rebuild Instructions

### Prerequisites

Ensure the following are installed on your development machine:
- **Node.js** v20 or later (use `node --version` to verify)
- **npm** v10 or later (comes with Node.js)
- **Git** (for cloning)
- A **MongoDB Atlas** account (free tier sufficient)
- A code editor (VS Code recommended)

---

### Step 1: Project Setup

Create the project folder structure:

```
mkdir trcapital
cd trcapital
mkdir backend frontend
```

Initialize git (optional but recommended):
```
git init
```

Create root `.gitignore`:
```
node_modules/
.env
dist/
.DS_Store
```

---

### Step 2: Backend Setup

Navigate to the backend folder:
```
cd backend
```

Initialize npm project:
```
npm init -y
```

Open `package.json` and modify it to:
```json
{
  "name": "trcapital-backend",
  "version": "1.0.0",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  }
}
```

Install dependencies:
```
npm install express@^5.2.1 mongoose@^9.1.3 mongodb@^7.0.0 cors@^2.8.5 dotenv@^17.2.3
```

Create `/backend/models/Contact.js`:
- Define Mongoose schema with fields: fullName, email, linkedin, companyName, sector, problemGap, solution, deckLink, createdAt
- All fields required except createdAt
- Export as default Mongoose model named "Contact"

Create `/backend/server.js`:
- Import express, cors, dotenv, mongoose, and Contact model
- Call `dotenv.config()`
- Create express app
- Apply `cors()` and `express.json()` middleware
- Connect to MongoDB: `mongoose.connect(process.env.MONGO_URI)`
- Define `GET /` route: returns "TR Capital API is running"
- Define `POST /api/contact` route: creates and saves Contact document, returns 201
- `app.listen(process.env.PORT || 5000)`

---

### Step 3: Backend Database Setup

1. Go to [mongodb.com](https://mongodb.com) → Sign up / Login
2. Create a new project → Create a free M0 cluster
3. In Database Access → Create a database user with a strong password
4. In Network Access → Add IP `0.0.0.0/0` (allow all — for development)
5. In your cluster → Connect → "Connect your application" → Copy the connection string
6. Create `/backend/.env`:
   ```
   MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.XXXXX.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   PORT=5000
   ```
   Replace `YOUR_USERNAME`, `YOUR_PASSWORD`, and the cluster URL with your actual values.

---

### Step 4: Frontend Setup

Navigate to frontend folder:
```
cd ../frontend
```

Create Vite + React project (or initialize manually):
```
npm create vite@latest . -- --template react
```

Install additional dependencies:
```
npm install framer-motion@^12.26.2 lucide-react@^0.562.0 react-router-dom@^7.12.0 clsx@^2.1.1 tailwind-merge@^3.4.0 tailwindcss@^4.1.18 @tailwindcss/vite@^4.1.18
```

Configure Vite (`vite.config.js`):
```javascript
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()]
})
```

Configure Tailwind in `src/index.css`:
- Add `@import "tailwindcss"` at top
- Add `@theme` block with all color, typography, and shadow tokens from the Design System section of this document
- Add custom utility classes: `.container-custom`, `.glass-header`, `.card-premium`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.text-gradient-gold`, `.input-field`

Create environment file `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

---

### Step 5: Build the Application

Build the following files in order:

**Utilities and Base:**
1. `src/lib/utils.js` — `cn()` function using clsx + tailwind-merge

**Static Data:**
2. `src/data/portfolioData.jsx` — 6 company objects with slug, name, sector, description, logo, website, content (JSX)
3. `src/data/insightsData.jsx` — 6 article objects with slug, title, excerpt, tag, date, readTime, image URL, content (JSX)

**UI Primitives:**
4. `src/components/ui/BackgroundGradient.jsx` — Animated gradient border wrapper
5. `src/components/ui/CardHoverEffect.jsx` — Hover effect card grid
6. `src/components/ui/Spotlight.jsx` — SVG spotlight glow

**Layout Components:**
7. `src/components/ScrollToTop.jsx` — `useLocation` + `useEffect` scroll-to-top
8. `src/components/Header.jsx` — Fixed navbar, scroll glass effect, mobile menu
9. `src/components/Footer.jsx` — 4-column footer
10. `src/layout/Layout.jsx` — `<Header> + <ScrollToTop> + <Outlet> + <Footer>`

**Pages:**
11. `src/pages/Home.jsx`
12. `src/pages/Partnerships.jsx`
13. `src/pages/Portfolio.jsx`
14. `src/pages/PortfolioArticle.jsx`
15. `src/pages/Insights.jsx`
16. `src/pages/InsightArticle.jsx`
17. `src/pages/Contact.jsx`
18. `src/pages/PrivacyPolicy.jsx`
19. `src/pages/TermsOfService.jsx`

**App Entry:**
20. `src/App.jsx` — React Router `<BrowserRouter>` + `<Routes>` with all page routes under `<Layout>`
21. `src/main.jsx` — `ReactDOM.createRoot(document.getElementById("root")).render(<App />)`

---

### Step 6: Run the Project Locally

**Start Backend:**
```bash
cd backend
npm run dev
# Server starts at http://localhost:5000
# Should log: "MongoDB connected" and "TR Capital API running on port 5000"
```

**Start Frontend (in a new terminal):**
```bash
cd frontend
npm run dev
# Vite dev server starts at http://localhost:5173
```

**Verify:**
- Open `http://localhost:5173` — should see TR Capital homepage
- Navigate all pages: `/partnerships`, `/portfolio`, `/insights`, `/contact-us`
- Submit test pitch form → check MongoDB Atlas for new document in `contacts` collection

---

### Step 7: Production Build & Deployment

**Build Frontend:**
```bash
cd frontend
npm run build
# Outputs to /frontend/dist/
```

**Deploy Frontend to Vercel:**
1. Push code to GitHub
2. Connect repo to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL = https://your-backend-url.com`
6. Deploy

**Deploy Backend to Railway:**
1. Push backend code to GitHub (or connect Railway directly)
2. Create new Railway project → Deploy from GitHub repo
3. Set root directory to `/backend`
4. Add environment variables: `MONGO_URI`, `PORT=8080` (or Railway auto-assigns)
5. Deploy → Railway provides a public URL (e.g., `https://trcapital-backend.railway.app`)

**Update Frontend Environment Variable:**
- In Vercel dashboard → Settings → Environment Variables
- Update `VITE_API_URL` to point to your Railway backend URL
- Redeploy frontend

**Production MongoDB Atlas Network Access:**
- In MongoDB Atlas → Network Access → Add IP for Railway's static IP (or keep 0.0.0.0/0 for simplicity)

**Custom Domain (Optional):**
- In Vercel: Settings → Domains → Add `trcapital.in`
- Configure DNS: Add CNAME record pointing to Vercel
- SSL/TLS: Automatically provisioned by Vercel

---

### Step 8: Post-Deployment Verification Checklist

- [ ] Homepage loads without errors
- [ ] All 9 routes navigate correctly
- [ ] Portfolio filter buttons work
- [ ] Individual portfolio/insight article pages load by slug
- [ ] Contact form submits successfully (check MongoDB Atlas for new documents)
- [ ] Contact form validation shows errors for empty fields
- [ ] Mobile menu opens and closes
- [ ] Header glass effect activates on scroll
- [ ] All images load (local assets + Unsplash CDN)
- [ ] HTTPS certificate active (Vercel auto-provisions)
- [ ] CORS error absent in browser console

---

## Appendix: Brand Assets & Naming

### Brand Name
**TR Capital** (replaces "IE Fund" throughout all UI, metadata, and content)

### Brand Email
`info@trcapital.in`

### Office Address
Update footer and Privacy Policy with TR Capital's actual address.

### Logo
Replace `IeFund.png` with `TRCapital.png` — a new logo asset in dark-background-compatible format (SVG or PNG with transparent background).

### Domain
`trcapital.in` (frontend), `api.trcapital.in` (backend, optional custom domain)

### Social / Metadata
Update all page titles, meta descriptions, and Open Graph tags from "IE Fund" to "TR Capital".

---

*This document was generated on 2026-04-10 as a complete reverse-engineering blueprint of the IE Fund project, transformed to TR Capital specifications. All architectural decisions, data structures, and implementation details reflect the actual codebase as explored.*
