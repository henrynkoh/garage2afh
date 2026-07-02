# Garage2AFH — Quick Start (5 Minutes)

Get the app running and preview the full blueprint in under 5 minutes.

## Prerequisites

- Node.js 18+ and npm
- A modern browser (Chrome, Safari, Firefox)

## 1. Install & Run

```bash
cd garage2afh
npm install
npm run dev
```

Open **http://localhost:3000**

## 2. Test the Lead Flow

1. Click the yellow **Download Your Free Copy Now** button
2. Fill in: name, email, property type, revenue goal
3. Click **View Your Free Blueprint**
4. You land on `/blueprint/preview` with the full guide

## 3. Key Pages

| URL | What it is |
|---|---|
| `/` | Landing page + lead form |
| `/blueprint/preview?name=YourName` | Full blueprint preview |
| `/blueprint/owner-managed` | Scenario A — become your own GC in WA |
| `/api/blueprint/download?name=YourName` | PDF download |

## 4. Download the PDF

On the preview page, scroll through the content, then click **Download Your Free Copy Now** (top or bottom).

## 5. Deploy (Optional)

```bash
npm run build
npm start
```

Or push to GitHub and deploy on [Vercel](https://vercel.com).

## 6. Connect Email (Optional)

Copy `.env.example` to `.env.local` and add your Mailchimp/ConvertKit/Resend keys. Edit `src/app/actions/submit-lead.ts` to send leads to your CRM.

## What's Inside the Blueprint

- 8-system AFH conversion framework with PERT timelines & costs
- System 3: materials list, labor hiring, verified cost summary
- Scenario A: WA GC registration guide ($55K–$166K owner-managed)
- Puget Sound market data (Kent, Auburn, Tumwater, Puyallup)

## Next Steps

- Read [TUTORIAL.md](./TUTORIAL.md) for a full walkthrough
- Read [MANUAL.md](./MANUAL.md) for complete reference
- Use [marketing/](./marketing/) for ready-to-post ads
