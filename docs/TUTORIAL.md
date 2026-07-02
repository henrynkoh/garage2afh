# Garage2AFH — Step-by-Step Tutorial

This tutorial walks you through the entire Garage2AFH web app — from first visit to PDF download and owner-managed GC path.

---

## Part 1: Landing Page (2 min)

### What you see

- Black header with Garage2AFH branding
- Yellow banner: contracting & AFH professionals
- Bold headline about systems for AFH & garage conversion owners
- Two SVG flowcharts (full pipeline + WA compliance)
- Yellow CTA buttons

### What to do

1. Open **http://localhost:3000**
2. Read the headline and flowchart descriptions
3. Click **Download Your Free Copy Now**

---

## Part 2: Lead Capture Form (1 min)

The modal collects:

| Field | Purpose |
|---|---|
| Full Name | Personalizes PDF cover |
| Email | Lead capture / CRM |
| Phone | Optional follow-up |
| Property Type | Segmentation (garage conversion, existing AFH, etc.) |
| Monthly Revenue Goal | Qualification |

Click **View Your Free Blueprint** to submit.

**Behind the scenes:** `submitLead` Server Action validates with Zod, logs the lead, and redirects to the preview page.

---

## Part 3: Blueprint Preview (10–20 min)

URL: `/blueprint/preview?name=YourName`

### Section guide

1. **Cover** — Your name, version, regions, disclaimer
2. **Table of Contents** — Jump links to all 14 sections
3. **Visual Pipeline** — Two flowchart diagrams
4. **Sections 1–3** — Welcome, audience, 8-system framework + Master PERT table
5. **Sections 4–11** — Systems 1–8 with PERT plans (cost, timeline, daily tasks)
6. **System 3 expanded** — Materials table, labor hiring, verified costs
7. **Section 12** — 90-day roadmap with PERT phases
8. **Sections 13–14** — Local focus, next steps

### System 3 highlights

- **38 line-item materials** with unit prices and sources
- **19 trade labor rows** with hourly rates and man-hours
- **Top 10 architects** and **distributors** (Puget Sound)
- **Verified Cost Summary** — Scenario A ($55K–$166K) vs Scenario B vs market ($90K–$180K)

### Download PDF

When satisfied with the content, click **Download Your Free Copy Now**. The PDF includes all sections plus System 3 build guide and Scenario A summary.

---

## Part 4: Scenario A — Owner-Managed GC (15 min)

URL: `/blueprint/owner-managed`

Or click **How to become GC →** in the green Verified Cost Summary box.

### What you'll learn

1. Why Scenario A saves 15–25% GC markup
2. WA L&I registration (not exam-based licensing)
3. 5-step process: business → bond → insurance → application → renewal
4. Startup costs: **$2,000–$8,000** initial, **2–6 weeks** timeline
5. Specialty trades you must subcontract (electrical, plumbing, HVAC)
6. 12-week daily playbook as owner-GC
7. Scenario A vs B comparison table
8. Local L&I offices (Tukwila, Tacoma, Olympia)

### Recommended action order

1. Register UBI with WA DOR
2. Form LLC (optional but recommended)
3. Get $30K surety bond quote
4. Get general liability insurance ($250K+ CSL)
5. Submit Form F625-001-000 in person at L&I
6. Verify at secure.lni.wa.gov/verify
7. Pull first permit on your garage conversion

---

## Part 5: Customize for Your Business (30 min)

### Update lead capture

Edit `src/app/actions/submit-lead.ts` — add Mailchimp, ConvertKit, or Resend API call.

### Update branding

- `src/content/blueprint-guide.ts` — copy and sections
- `src/app/globals.css` — colors (`--brand-yellow`)
- `src/app/layout.tsx` — SEO metadata

### Update costs

- `src/content/system3-conversion-build.ts` — materials
- `src/content/system3-labor-hiring.ts` — labor rates
- `src/lib/cost-summary.ts` — verified totals

### Deploy

```bash
npm run build
# Deploy to Vercel, or:
npm start
```

---

## Part 6: Marketing (see marketing folder)

Ready-to-post ads for Facebook, Instagram, Threads, Blogger, Naver, Tistory, WordPress, newsletter, and email are in `docs/marketing/`.

Start with `docs/marketing/facebook.md` and `docs/marketing/email.md`.

---

## Troubleshooting

| Issue | Fix |
|---|---|
| Dev server won't start | Run `npm install`, check Node 18+ |
| PDF download fails | Check `/api/blueprint/download` in browser; review terminal logs |
| Form doesn't redirect | Clear cache; check browser console for errors |
| Build warning about lockfiles | Safe to ignore, or set `turbopack.root` in `next.config.ts` |

---

## Tutorial Complete

You now know how to run, preview, download, and customize Garage2AFH. For deep reference, see [MANUAL.md](./MANUAL.md).
