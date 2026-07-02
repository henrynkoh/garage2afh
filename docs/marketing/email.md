# Email Templates — Garage2AFH

Replace `[LINK]`, `[NAME]`, `[FIRST_NAME]` with merge tags from your ESP (Mailchimp, ConvertKit, Resend).

---

## Email 1 — Instant delivery (after form submit)

**Subject:** Your Garage2AFH Systems Blueprint is ready, [FIRST_NAME]  
**Preview:** 8 systems, verified costs, WA GC guide — preview & download inside.

---

Hi [FIRST_NAME],

Thanks for requesting the **Garage2AFH Systems Blueprint**.

Your personalized guide is ready:

**[Preview & Download Your Blueprint →]([LINK]/blueprint/preview?name=[NAME])**

### What's waiting for you

- 14 sections from zoning to revenue  
- PERT timelines with daily tasks  
- 38-material cost table (Puget Sound 2026)  
- 19-trade labor hiring guide  
- Scenario A: how to register as your own GC in WA  

When you've reviewed the content, click **Download Your Free Copy Now** on the preview page to save your PDF.

Talk soon,  
Garage2AFH Team

---

## Email 2 — Follow-up (Day 2, if no download)

**Subject:** Did you get a chance to review your blueprint?  
**Preview:** Scenario A alone could save you $15K–$25K in GC markup.

---

Hi [FIRST_NAME],

You signed up for the Garage2AFH Blueprint — just checking you got it.

Quick highlight most owners miss: **Scenario A (owner-managed)**.

| Path | Cost range |
|---|---|
| Hire outside GC | $90K–$180K turnkey |
| Owner-managed subs | $55K–$166K verified |

The blueprint includes the full WA L&I GC registration guide ($2K–$8K startup, 2–6 weeks).

**[Open Your Blueprint →]([LINK]/blueprint/preview?name=[NAME])**

— Garage2AFH

---

## Email 3 — Scenario A deep dive (Day 5)

**Subject:** How to become your own GC in Washington (no exam required)  
**Preview:** 5 steps, $2K–$8K startup, 2–6 weeks.

---

Hi [FIRST_NAME],

Washington doesn't require a trade exam for standard General Contractor registration.

You need:
1. DOR UBI / business license  
2. $30,000 surety bond (~$300–$1,500/yr)  
3. General liability insurance ($250K CSL min)  
4. L&I Form F625-001-000 (~$150)  
5. Annual renewal  

Full guide: **[Scenario A — Owner-Managed GC →]([LINK]/blueprint/owner-managed)**

Your blueprint: **[LINK]/blueprint/preview?name=[NAME]**

— Garage2AFH

---

## Email 4 — Last chance (Day 10)

**Subject:** Last reminder: your free AFH blueprint  
**Preview:** 14 sections. Verified Puget Sound costs. Free PDF.

---

Hi [FIRST_NAME],

Your Garage2AFH Systems Blueprint is still available — free, personalized, and ready to download.

**[Get Your Blueprint →]([LINK]/blueprint/preview?name=[NAME])**

Built for Kent, Auburn, Tumwater, Puyallup AFH operators.

— Garage2AFH

---

## Email 5 — Welcome to list (generic subscribe)

**Subject:** Welcome to Garage2AFH  
**Preview:** WA AFH systems, garage conversions, and free resources.

---

Welcome [FIRST_NAME],

You're now on the Garage2AFH list — systems and resources for Washington State AFH garage conversions.

**First step:** Download the free Systems Blueprint.  
**[LINK]**

We'll send practical tips on permits, DSHS, labor, and owner-managed GC registration.

— Garage2AFH Team

---

## Plain-text version (Email 1)

```
Hi [FIRST_NAME],

Your Garage2AFH Systems Blueprint is ready.

Preview & download:
[LINK]/blueprint/preview?name=[NAME]

Includes: 8 systems, PERT costs, materials, labor, WA GC guide.

— Garage2AFH
```

---

## ESP setup notes

| Platform | Merge tags |
|---|---|
| Mailchimp | *|FNAME|*, *|LNAME|* |
| ConvertKit | {{ subscriber.first_name }} |
| Resend | {{FIRST_NAME}} or custom fields |

Connect form submission in `src/app/actions/submit-lead.ts` to trigger Email 1 via your ESP API or webhook.

---

## Transactional email HTML snippet (CTA button)

```html
<table role="presentation" cellspacing="0" cellpadding="0">
  <tr>
    <td style="background-color:#FFCC00;padding:16px 32px;text-align:center;">
      <a href="[LINK]/blueprint/preview?name=[NAME]" 
         style="color:#000000;font-weight:bold;font-size:18px;text-decoration:none;">
        Download Your Free Copy Now
      </a>
    </td>
  </tr>
</table>
```
