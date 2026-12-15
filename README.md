<!-- ============================================================
     PROJECT HEADER
     ============================================================ -->

<div align="center">

<img src="public/images/hero-electrical-craft.png" alt="Al-Sha Electric Work — Distribution Board Craftsmanship" width="480" />

# Al-Sha Electric Work

**Production-ready web platform for Al-Sha Electric Work — Salem's direct master electrical specialist led by Althaf Ahmed (15 years experience, Gulf-returned).**

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-07111E?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-07111E?style=flat&logo=typescript&logoColor=F2B705)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-07111E?style=flat&logo=tailwindcss&logoColor=F2B705)](https://tailwindcss.com/)
[![Repo](https://img.shields.io/badge/GitHub-Bilalyzr%2Fal--sha-F2B705?style=flat&logo=github&logoColor=07111E)](https://github.com/Bilalyzr/al-sha)

[**Live Site**](https://alshaelectric.in) · [**Emergency Triage**](https://alshaelectric.in/emergency-electrician-salem) · [**Report Bug**](https://github.com/Bilalyzr/al-sha/issues/new?labels=bug) · [**Request Feature**](https://github.com/Bilalyzr/al-sha/issues/new?labels=enhancement)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Verification & Checks](#-verification--checks)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)
- [Acknowledgments](#-acknowledgments)

---

## 🔍 Overview

### The Problem
Homeowners and commercial businesses in Salem (Tamil Nadu) often rely on generic service aggregators or unverified local technicians who charge opaque rates, skip 30mA RCCB/earthing checks, and hide behind call centers when faults recur.

### The Solution
**Al-Sha Electric Work** is a high-trust, mobile-first Next.js platform engineered around **direct specialist accountability** (`Althaf Ahmed`, `+91 90033 10526`, `Salem – 636005`). It pairs Swiss-Industrial editorial clarity with instant WhatsApp/Call routing, an interactive 3-step labour cost estimator, dedicated hyper-local Salem neighborhood pages, and a hardened lead-capture API.

### Key Metrics & Scope
- ⚡ **33 Static / SSG Routes** prerendered via Next.js App Router (`generateStaticParams`)
- 🛡️ **5-Layer API Defense** on `/api/lead` (Zod validation, honeypot, magic-byte MIME verification, 5 req / 15 min IP rate limiter, optional Cloudflare Turnstile)
- 📍 **6 Salem Local SEO Pages** + **7 Core Electrical Service Pages** + **3 Homeowner Safety Guides**

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📞 **Zero-Friction Direct Dispatch** | Sticky mobile dock (`Call Now`, context-aware `WhatsApp`, `Free Quote`) + `/emergency-electrician-salem` 3-step safety triage |
| 🧮 **3-Step Labour Cost Estimator** | Client-side configurator (`Property Type → Work Scope → INR Range`) with 1-tap WhatsApp estimate summary |
| 🔍 **Before / After Panel Audit** | Interactive real-photo comparison slider (`BEFORE` / `50/50` / `AFTER`) + untruncated hazard & safety ledger |
| 📸 **Fault Photo Lead Intake** | `React Hook Form` + `Zod` callback form supporting optional 5 MB JPG/PNG/WebP switchboard uploads with server magic-byte checks |
| 🗺️ **Hyper-Local Salem SEO & Schema** | `Electrician`, `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD + dynamic `sitemap.xml` and `robots.txt` |

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js `16.5.1` (App Router, SSG + Route Handlers), React `19.3.1` |
| **Language** | TypeScript `5.x` (strict mode) |
| **Styling & Icons** | Tailwind CSS `v4` (`@tailwindcss/turbopack`), `lucide-react` |
| **Forms & Validation** | `react-hook-form`, `@hookform/resolvers`, `zod` `v4` |
| **Fonts** | `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` via `next/font/google` |
| **Notifications & Security** | Resend Email API, Telegram Bot API, Cloudflare Turnstile, HSTS/CSP Security Headers |

---

## 🏗 Architecture

```mermaid
flowchart LR
    U[Salem Homeowner / Mobile] --> UI[Next.js App Router SSG Pages]
    U -->|1-Tap Call / WhatsApp| Direct[tel:+919003310526 / wa.me]
    UI -->|POST /api/lead| API[Rate-Limited Zod + Magic-Byte Validator]
    API -->|Optional| TS[Cloudflare Turnstile]
    API -->|Email Alert| Resend[Resend -> alshaelectricworks@gmail.com]
    API -->|Instant Push| TG[Telegram Bot Alert]
```

**Key design decisions:**
- **Single Source of Truth (`src/config/business.ts`):** All NAP details (`Al-Sha Electric Work`, `Althaf Ahmed`, `+91 90033 10526`, `Salem – 636005`), OEM brands, warranty terms, and WhatsApp link builders live in one typed module so UI, footer, and JSON-LD schemas never drift.
- **Swiss Industrial Visual System:** Alternates Warm Architectural Stone (`#F4F3EF`), Crisp Paper White (`#FFFFFF`), and Deep Midnight Navy (`#07111E`) with Industrial Gold (`#F2B705`) reserved for dark surfaces/CTA fills and `#9A4D06` copper ink for WCAG AA contrast on light surfaces.
- **Zero-Dependency Rate Limiting & Graceful Dev Fallbacks:** `/api/lead` enforces sliding-window IP rate limiting (`429`) and falls back safely to terminal logging when optional production keys (`RESEND_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TURNSTILE_SECRET_KEY`) are not set locally.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `>= 20.x` (tested on `v24.15.0`)
- `npm` `>= 10.x`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Bilalyzr/al-sha.git
cd al-sha

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Environment Variables

All environment variables are optional for local development (lead submissions log cleanly to the server console). Configure them in `.env.local` or Vercel for production:

| Variable | Description | Required | Default |
|---|---|:---:|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for sitemap & JSON-LD | ❌ | `https://alshaelectric.in` |
| `RESEND_API_KEY` | Resend API key for lead emails to `alshaelectricworks@gmail.com` | ❌ | — |
| `RESEND_FROM_EMAIL` | Verified Resend sender address | ❌ | `Al-Sha Leads <onboarding@resend.dev>` |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for instant mobile lead alerts | ❌ | — |
| `TELEGRAM_CHAT_ID` | Target Telegram chat ID for lead notifications | ❌ | — |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile server-side verification secret | ❌ | — |

> ⚠️ Never commit `.env.local` or secret keys to version control.

---

## 💻 Usage

### Health Check & Lead API Example

```bash
# Health check
curl http://localhost:3000/api/health

# Submit a callback lead (JSON)
curl -X POST http://localhost:3000/api/lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ramesh Kumar",
    "phone": "9876543210",
    "area": "Suramangalam (636005)",
    "serviceType": "DB & Panel Upgrades",
    "details": "Need 3-phase TPN DB upgrade with 30mA RCCB"
  }'
```

**Response:**

```json
{
  "ok": true
}
```

<details>
<summary><b>📸 Visual Previews</b></summary>

| Before Panel | After Panel |
|---|---|
| <img src="public/images/before-panel.png" width="350" alt="Legacy Panel Before Upgrade"/> | <img src="public/images/after-panel.png" width="350" alt="Upgraded Modular DB Panel"/> |

| Tools & Testing Kit | Architectural Lighting |
|---|---|
| <img src="public/images/about-tools-testing.png" width="350" alt="Diagnostic Tools"/> | <img src="public/images/hero-detail-lighting.png" width="350" alt="LED Cove Lighting & Switchboard"/> |

</details>

---

## 📁 Project Structure

```
al-sha/
├── public/images/                         # Editorial photography assets (4:3 PNG)
├── src/
│   ├── app/
│   │   ├── page.tsx                       # Homepage (SSG)
│   │   ├── layout.tsx                     # Global fonts & persistent shell
│   │   ├── globals.css                    # Swiss-Industrial design tokens
│   │   ├── emergency-electrician-salem/   # Urgent fault triage page
│   │   ├── services/ & services/[slug]/   # 7 core electrical service pages
│   │   ├── service-areas/[area]/          # 6 Salem locality SEO pages
│   │   ├── projects/                      # Filterable Before/After case studies
│   │   ├── pricing/                       # Rate card + 3-step Cost Estimator
│   │   ├── guides/ & guides/[slug]/       # 3 Salem homeowner safety guides
│   │   ├── about/ & contact/              # Founder profile & full intake form
│   │   ├── privacy-policy/ & warranty-terms/
│   │   ├── api/lead/route.ts              # Validated, rate-limited lead API
│   │   ├── api/health/route.ts            # Health check endpoint
│   │   ├── sitemap.ts & robots.ts         # Dynamic SEO indexing
│   ├── components/
│   │   ├── layout/                        # UtilityBar, Navbar, StickyMobileBar, Footer
│   │   ├── sections/                      # HeroCraftFrame
│   │   ├── interactive/                   # QuoteForm, CostEstimator, BeforeAfterSlider, etc.
│   │   └── seo/                           # JsonLd renderer
│   ├── config/business.ts                 # Single source of truth for NAP & branding
│   ├── content/                           # Typed services, areas, projects, pricing, guides, reviews
│   └── lib/                               # Zod validation, JSON-LD builders, analytics
├── next.config.ts                         # Security headers & Turbopack config
└── package.json
```

---

## 🧪 Verification & Checks

Run TypeScript type-checking, ESLint, and full production SSG build verification:

```bash
npx tsc --noEmit        # Strict TypeScript check
npm run lint            # ESLint check
npm run build           # Production Next.js SSG + API build
npm run start           # Serve production build locally
```

---

## 📦 Deployment

Designed for zero-config deployment on **Vercel**:
1. Connect the `Bilalyzr/al-sha` repository to Vercel.
2. Add optional environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TURNSTILE_SECRET_KEY`).
3. Deploy `main` — HTTP security headers (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) are automatically enforced via `next.config.ts`.

---

## 🗺 Roadmap

- [x] Core layout shell, Swiss-Industrial design tokens & `business.ts` single source of truth
- [x] 7 Core Service pages, 6 Salem Locality pages, Projects, Pricing Estimator & Safety Guides
- [x] Rate-limited `/api/lead` with Zod + magic-byte photo validation
- [x] Custom photorealistic editorial assets in `public/images/`
- [ ] Replace placeholder assets with on-site field photography from Althaf Ahmed
- [ ] Bilingual English / Tamil (`EN | தமிழ்`) toggle for Hero & Emergency Triage

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "feat: add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

Private commercial project for **Al-Sha Electric Work** (Salem, Tamil Nadu). All rights reserved.

---

## 📬 Contact

**Al-Sha Electric Work** — Led by **Althaf Ahmed** (15 Years Experience · Gulf-Returned Master Electrician)

- **Phone / WhatsApp:** `+91 90033 10526`
- **Email:** `alshaelectricworks@gmail.com`
- **Location:** Suramangalam / Meyyanur Corridor, Salem – 636005, Tamil Nadu, India
- **Repository:** [https://github.com/Bilalyzr/al-sha](https://github.com/Bilalyzr/al-sha)

---

## 🙏 Acknowledgments

- [Next.js App Router](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

<div align="center">

⭐ **If you found this useful, consider giving it a star!** ⭐

</div>
