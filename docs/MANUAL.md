# Garage2AFH — Complete Manual

**Version:** 2026 Edition  
**Product:** Garage2AFH Systems Blueprint Web App  
**Audience:** WA AFH owners, real estate investors, contractors (Kent, Auburn, Tumwater, Puyallup, Puget Sound)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Architecture](#2-architecture)
3. [User Flows](#3-user-flows)
4. [Content System](#4-content-system)
5. [Cost & PERT Models](#5-cost--pert-models)
6. [System 3 Build Guide](#6-system-3-build-guide)
7. [Scenario A — Owner-Managed GC](#7-scenario-a--owner-managed-gc)
8. [Lead Capture & CRM](#8-lead-capture--crm)
9. [PDF Generation](#9-pdf-generation)
10. [Deployment](#10-deployment)
11. [Customization Guide](#11-customization-guide)
12. [Marketing Assets](#12-marketing-assets)
13. [Verification & Disclaimers](#13-verification--disclaimers)

---

## 1. Overview

Garage2AFH is a Next.js 16 landing page and interactive blueprint delivery system for Washington State Adult Family Home (AFH) garage conversion projects.

### Core capabilities

- Landing page with lead capture
- Full blueprint preview (14 sections, PERT plans, materials, labor)
- PDF download with personalized cover
- Scenario A owner-managed GC registration guide
- Verified cost models (materials, labor, market benchmarks)

### Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Validation | Zod |
| PDF | PDFKit (server-side) |
| Language | TypeScript |

---

## 2. Architecture

```
src/
├── app/
│   ├── page.tsx                    # Landing (/)
│   ├── layout.tsx                  # SEO metadata
│   ├── actions/submit-lead.ts      # Server Action
│   ├── api/blueprint/download/     # PDF API route
│   └── blueprint/
│       ├── preview/page.tsx        # Full blueprint preview
│       └── owner-managed/page.tsx  # Scenario A GC guide
├── components/
│   ├── LandingPage.tsx
│   ├── LeadFormModal.tsx
│   ├── BlueprintPreview.tsx
│   ├── Flowcharts.tsx
│   ├── PertPlanBlock.tsx
│   ├── System3ConversionBuildBlock.tsx
│   ├── System3LaborHiringBlock.tsx
│   ├── VerifiedCostSummaryBlock.tsx
│   └── OwnerManagedGcGuide.tsx
├── content/
│   ├── blueprint-guide.ts          # 14 blueprint sections
│   ├── blueprint-pert.ts           # PERT plans Systems 1–8
│   ├── system3-conversion-build.ts # Materials, architects, distributors
│   ├── system3-labor-hiring.ts     # Labor trades, GC list
│   └── scenario-a-owner-gc-guide.ts # WA GC registration
└── lib/
    ├── cost-summary.ts             # Verified cost calculations
    ├── generate-blueprint-pdf.ts   # PDF builder
    └── download-blueprint.ts       # Client download trigger
```

---

## 3. User Flows

### Flow A: Lead → Preview → Download

```
Landing (/) → CTA click → Lead form modal → Submit
  → /blueprint/preview?name=... → Review content → Download PDF
```

### Flow B: Scenario A GC research

```
Preview page → Verified Cost Summary → "How to become GC →"
  → /blueprint/owner-managed → Registration checklist
```

### Flow C: Direct PDF (API)

```
GET /api/blueprint/download?name=YourName → PDF file download
```

---

## 4. Content System

All blueprint text lives in `src/content/` as TypeScript modules (not CMS). Edit files directly to update copy.

| File | Contents |
|---|---|
| `blueprint-guide.ts` | 14 sections, meta, checklists |
| `blueprint-pert.ts` | PERT plans, master summary, 90-day roadmap |
| `system3-conversion-build.ts` | 38 materials, 10 architects, 15 distributors |
| `system3-labor-hiring.ts` | 19 trades, 10 GCs, discovery sources |
| `scenario-a-owner-gc-guide.ts` | WA L&I registration, startup costs |

Components import content and render tables, PERT blocks, and guides.

---

## 5. Cost & PERT Models

### PERT formula

```
Expected days = (Optimistic + 4 × Most Likely + Pessimistic) / 6
```

### Verified cost tiers (System 3)

| Tier | Low | High |
|---|---|---|
| Materials only | $13,024 | $23,885 |
| Sub labor (17 trades) | $23,350 | $61,900 |
| Scenario A (owner-managed) | $55,094 | $166,114 |
| Scenario B (GC-managed) | $68,906 | $219,907 |
| Market turnkey (Puget Sound) | $90,000 | $180,000 |

**Important:** Do not sum GC fee AND all subs at maximum — pick Scenario A or B.

Source: `src/lib/cost-summary.ts` → `calcVerifiedSystem3Costs()`

---

## 6. System 3 Build Guide

Rendered on preview page under System 3 section.

### Materials table

- 38 line items across 9 categories
- Unit, qty, unit $, total $, source per row
- Footer: owner-managed direct total

### Labor table

- 19 trades with hourly rate, man-hours, project cost
- Subtotals: subs only / GC only / reference (all trades)

### Architects & distributors

- Top 10 Puget Sound ADU/AFH architects with contact info
- Top 10 local + top 5 national material distributors

---

## 7. Scenario A — Owner-Managed GC

Page: `/blueprint/owner-managed`

### WA registration requirements

1. DOR UBI / business license
2. $30,000 surety bond (~$300–$1,500/yr premium)
3. General liability insurance ($250K CSL minimum)
4. L&I Form F625-001-000 (~$150.20 fee)
5. Annual renewal

### Startup: $2,000–$8,000 | Timeline: 2–6 weeks

No trade exam required for standard GC registration. Subcontract electrical (01), plumbing (63), HVAC (06).

Official: [lni.wa.gov](https://lni.wa.gov/licensing-permits/contractors/register-as-a-contractor) | Verify: [secure.lni.wa.gov/verify](https://secure.lni.wa.gov/verify)

---

## 8. Lead Capture & CRM

### Form fields

`name`, `email`, `propertyType`, `monthlyRevenueGoal`, `phone` (optional)

### Integration point

`src/app/actions/submit-lead.ts` — add API call after Zod validation:

```ts
// Example: Resend, Mailchimp, ConvertKit, Supabase, etc.
await fetch(process.env.CRM_WEBHOOK_URL, {
  method: "POST",
  body: JSON.stringify(lead),
});
```

### Environment variables

See `.env.example` for `MAILCHIMP_*`, `CONVERTKIT_*`, `RESEND_*` placeholders.

---

## 9. PDF Generation

- **Route:** `GET /api/blueprint/download?name=...`
- **Engine:** PDFKit in `src/lib/generate-blueprint-pdf.ts`
- **Pages:** Cover, TOC, flowcharts, all 14 sections, System 3 build guide, labor summary, Scenario A condensed guide
- **Config:** `serverExternalPackages: ["pdfkit"]` in `next.config.ts`

---

## 10. Deployment

### Local production test

```bash
npm run build
npm start
```

### Vercel

1. Push to GitHub
2. Import repo at vercel.com
3. Deploy (auto-detects Next.js)
4. Set env vars in Vercel dashboard

### Custom domain

Point DNS to Vercel; update `metadata` in `layout.tsx` with production URL.

---

## 11. Customization Guide

| What to change | File |
|---|---|
| Headlines & copy | `src/content/blueprint-guide.ts` |
| Yellow/black brand colors | `src/app/globals.css` |
| SEO title/description | `src/app/layout.tsx` |
| Material prices | `src/content/system3-conversion-build.ts` |
| Labor rates | `src/content/system3-labor-hiring.ts` |
| PERT timelines | `src/content/blueprint-pert.ts` |
| GC registration steps | `src/content/scenario-a-owner-gc-guide.ts` |
| Form fields | `src/components/LeadFormModal.tsx` + `submit-lead.ts` |

---

## 12. Marketing Assets

Ready-to-post content in `docs/marketing/`:

- Facebook, Instagram, Threads
- Blogger, WordPress
- Naver Blog, Tistory (Korean)
- Newsletter, Email templates

See `docs/marketing/README.md` for index.

---

## 13. Verification & Disclaimers

- **Educational only** — not legal, financial, or construction advice
- Verify L&I fees, DSHS standards, and local codes before acting
- Architect/distributor contacts should be confirmed before use
- Cost estimates are Puget Sound 2026 ranges; get 3 written bids per project
- Always verify contractor licenses at secure.lni.wa.gov/verify

---

*Garage2AFH LLC • Kent/Auburn/Tumwater/Puyallup • Washington State AFH Specialists*
