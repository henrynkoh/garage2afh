# Garage2AFH

**Washington State AFH & Garage Conversion Systems Blueprint** — a Next.js web app that captures leads, delivers a comprehensive interactive blueprint, and generates a personalized PDF.

Built for real estate investors, contractors, and AFH administrators in Kent, Auburn, Tumwater, Puyallup, and across Puget Sound.

---

## Features

| Feature | Description |
|---|---|
| **Landing page** | Yellow/black blueprint-style layout with flowcharts and CTAs |
| **Lead capture** | Modal form with Zod validation + Server Action |
| **Blueprint preview** | 14 sections, PERT plans, materials, labor, cost verification |
| **PDF download** | Personalized 14+ page PDF via PDFKit |
| **System 3 build guide** | 38 materials, 19 trades, architects, distributors |
| **Scenario A GC guide** | WA L&I registration for owner-managed projects |
| **Verified costs** | Scenario A ($55K–$166K) vs market ($90K–$180K) |

---

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

→ See [docs/QUICKSTART.md](docs/QUICKSTART.md) for the 5-minute guide.

---

## Documentation

| Doc | Purpose |
|---|---|
| [docs/QUICKSTART.md](docs/QUICKSTART.md) | 5-minute setup |
| [docs/TUTORIAL.md](docs/TUTORIAL.md) | Step-by-step walkthrough |
| [docs/MANUAL.md](docs/MANUAL.md) | Complete reference |
| [docs/marketing/](docs/marketing/) | Facebook, Instagram, email, blog ads |

---

## Routes

| Path | Description |
|---|---|
| `/` | Landing page |
| `/blueprint/preview?name=...` | Full blueprint preview |
| `/blueprint/owner-managed` | Scenario A — become your own GC |
| `/api/blueprint/download?name=...` | PDF download |

---

## Tech Stack

Next.js 16 • React 19 • TypeScript • Tailwind CSS 4 • Zod • PDFKit

---

## Lead Integration

Edit `src/app/actions/submit-lead.ts` to connect Mailchimp, ConvertKit, or Resend. Copy `.env.example` → `.env.local`.

---

## Deploy

```bash
npm run build
npm start
```

Or deploy to [Vercel](https://vercel.com).

---

## Project Structure

```
src/
  app/           # Routes, actions, API
  components/    # UI components
  content/       # Blueprint data (edit here)
  lib/           # PDF, cost calculations
docs/
  QUICKSTART.md  TUTORIAL.md  MANUAL.md
  marketing/     # Platform ad copy
```

---

## License

Private — Garage2AFH LLC. All rights reserved.
