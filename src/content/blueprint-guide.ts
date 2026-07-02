export type BlueprintSection = {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  bullets?: string[];
  checklist?: string[];
};

export const BLUEPRINT_META = {
  title: "Garage2AFH Systems Blueprint",
  subtitle:
    "The Complete Washington State Guide for AFH Owners, Investors & Contractors",
  version: "2026 Edition",
  company: "Garage2AFH LLC",
  regions: "Kent • Auburn • Tumwater • Puyallup • Greater Puget Sound",
  disclaimer:
    "This guide is for educational purposes. Always verify current DSHS, WABO, and local jurisdiction requirements before starting work.",
};

export const BLUEPRINT_SECTIONS: BlueprintSection[] = [
  {
    title: "Welcome — Why Systems Matter",
    paragraphs: [
      "Most AFH and garage-conversion projects fail from chaos, not bad intentions. Owners burn out juggling permits, contractors, licensing paperwork, staffing, and placements—all while trying to stay compliant with Washington State rules.",
      "The Garage2AFH Systems Blueprint maps every critical system so you can run your renovation and senior-care property business with more time, profit, and freedom.",
    ],
    bullets: [
      "Stop reinventing the wheel on every project",
      "Reduce costly compliance mistakes and rework",
      "Scale from one property to a portfolio",
      "Delegate confidently to contractors and staff",
    ],
  },
  {
    title: "Who This Blueprint Is For",
    paragraphs: [
      "This guide is built for Washington State professionals and property owners operating in competitive markets like Kent, Auburn, Tumwater, and Puyallup.",
    ],
    bullets: [
      "AFH administrators scaling beds and placements",
      "Real estate investors converting garages or SFRs to AFH",
      "Contractors specializing in egress, ADA, and senior-care renovations",
      "Property managers adding licensed care revenue streams",
      "DIY-minded owners who want step-by-step compliance clarity",
    ],
  },
  {
    title: "The 8-System Framework (Overview)",
    subtitle: "Your end-to-end AFH conversion pipeline",
    paragraphs: [
      "Every profitable AFH operation runs on eight interconnected systems. Weakness in one system creates bottlenecks in all others.",
      "Each system below includes a PERT project plan with cost estimates, optimistic/most-likely/pessimistic timelines, dependencies, critical path, and daily task breakdowns for field execution.",
    ],
    bullets: [
      "1. Property Research & Zoning Validation",
      "2. Permit & Plan Review Process",
      "3. Garage-to-Bedroom / ADU Conversion Build",
      "4. WABO & DSHS Compliance Systems",
      "5. AFH Licensing & Renewal",
      "6. Staffing, Training & Background Checks",
      "7. Marketing, Placements & Financials",
      "8. AI Automation & Operations Workflows",
    ],
  },
  {
    title: "System 1 — Property Research & Zoning",
    paragraphs: [
      "Before you buy, bid, or break ground, confirm the property can legally operate as an Adult Family Home (AFH) or support a garage conversion for licensed care.",
    ],
    bullets: [
      "Pull parcel data: lot size, setbacks, flood zone, HOA restrictions",
      "Confirm city/county zoning allows residential care or ADU conversions",
      "Check parking minimums and fire access for emergency vehicles",
      "Review neighborhood complaint history and saturation of existing AFHs",
      "Model bed count vs. square footage per DSHS space requirements",
      "Run pro forma: acquisition + renovation + 6-month carry vs. placement revenue",
    ],
    checklist: [
      "Zoning letter or confirmation from planning department",
      "Title report reviewed for liens and easements",
      "Comparable AFH rates documented for your submarket",
      "Exit strategy defined (hold, flip licensed, or rent as standard SFR)",
    ],
  },
  {
    title: "System 2 — Permits & Plan Review",
    paragraphs: [
      "Washington jurisdictions require permitted work for structural changes, egress windows, electrical, plumbing, and fire-life-safety upgrades. Unpermitted work is the #1 cause of licensing delays.",
    ],
    bullets: [
      "Submit architectural plans showing bedroom layouts, egress, and common areas",
      "Coordinate structural engineer for garage slab, headers, and load-bearing changes",
      "Schedule pre-application meeting with building department when available",
      "Track submittal → corrections → approval timeline in a shared project log",
      "Order inspections in sequence: rough-in, insulation, drywall, final",
      "Keep digital copies of all approved plans on-site and in cloud storage",
    ],
    checklist: [
      "Building permit application submitted",
      "Fire sprinkler/alarm plan approved (if required)",
      "Electrical and plumbing permits pulled",
      "Inspection pass list with dates and inspector names",
    ],
  },
  {
    title: "System 3 — Garage-to-Bedroom Conversion",
    subtitle: "Critical build standards for AFH readiness — full materials, sourcing & cost guide below",
    paragraphs: [
      "Garage conversions are among the fastest paths to added bed capacity—but they demand strict attention to egress, moisture control, HVAC, and accessibility.",
      "The expanded build guide below covers architect market survey, top Puget Sound design firms, a complete materials takeoff with unit pricing, local and national distributors with contact info, and grand total cost estimates from demo through final inspection.",
      "The labor hiring section lists every trade required for garage AFH conversion — general contractors, specialty subs, hourly rates, project costs, man-hours per category, and where to find pros via Facebook groups, Nextdoor, Angi, L&I, and local associations.",
    ],
    bullets: [
      "Egress windows: meet IRC opening size, sill height, and net clear area",
      "Ceiling height: verify minimums for habitable rooms in your jurisdiction",
      "Moisture mitigation: vapor barrier, insulation, and proper drainage",
      "HVAC: dedicated heating with individual room control where required",
      "ADA considerations: door widths, bathroom access, grab bars, turning radius",
      "Sound transmission: reduce noise between resident rooms and common areas",
      "Separate entrance planning if required for licensing or fire separation",
    ],
    checklist: [
      "Egress diagram on approved plans",
      "Hard-wired smoke/CO alarms interconnected per code",
      "Bathroom facilities meet resident capacity rules",
      "Final walkthrough with contractor punch list completed",
    ],
  },
  {
    title: "System 4 — WABO & DSHS Compliance",
    paragraphs: [
      "Washington AFH licensing falls under DSHS (Department of Social and Health Services). WABO (Washington Association of Building Officials) standards and local amendments affect your physical plant requirements.",
    ],
    bullets: [
      "Review current DSHS AFH licensing standards for bed capacity and square footage",
      "Complete initial licensing application with business entity and responsible party info",
      "Prepare for DSHS home study inspection: cleanliness, safety, documentation",
      "Maintain infection control, medication management, and incident reporting policies",
      "Document emergency plans: evacuation, disaster, and backup power if applicable",
      "Schedule WABO or local fire marshal review when triggered by jurisdiction",
      "Keep a compliance binder (physical + digital) updated quarterly",
    ],
    checklist: [
      "DSHS application packet complete",
      "Policy & procedure manual tailored to your home",
      "Staff training logs started before first resident",
      "Fire extinguisher tags current, exits clearly marked",
    ],
  },
  {
    title: "System 5 — AFH Licensing & Renewal",
    paragraphs: [
      "Licensing is not a one-time event. Renewals, change-of-ownership transfers, and bed-capacity increases each trigger their own process.",
    ],
    bullets: [
      "Track license expiration dates 90 days in advance",
      "Budget for renewal fees, background check updates, and continuing education",
      "Document any change in administrator, address, or bed count immediately",
      "Maintain complaint-free operations—DSHS complaint history affects referrals",
      "Use a licensing calendar shared with your operations manager",
    ],
    checklist: [
      "Administrator qualification documentation on file",
      "Annual inspection prep checklist scheduled",
      "Renewal payment and CE credits tracked",
    ],
  },
  {
    title: "System 6 — Staffing, Training & Placements",
    paragraphs: [
      "Revenue follows placements. Placements follow trust. Trust follows trained, compliant staff and a well-run home environment.",
    ],
    bullets: [
      "Define staffing ratios aligned with resident acuity and license type",
      "Run Washington State background checks and maintain personnel files",
      "Onboard with orientation covering policies, reporting, and emergency procedures",
      "Create shift handoff templates (meals, meds, behaviors, appointments)",
      "Partner with discharge planners, hospitals, and placement agencies",
      "Track referral sources and cost-per-placement in your CRM",
    ],
    checklist: [
      "Job descriptions and signed acknowledgments on file",
      "Ongoing training calendar (CPR, dementia care, documentation)",
      "Placement pipeline tracker with weekly follow-up",
    ],
  },
  {
    title: "System 7 — Marketing & Financials",
    paragraphs: [
      "Treat your AFH like a business with clear unit economics—not a side project.",
    ],
    bullets: [
      "Set private-pay and Medicaid rates based on acuity and market comps",
      "Build a simple P&L: revenue per bed, food, utilities, payroll, insurance",
      "Reserve capex fund for maintenance, licensing, and vacancy periods",
      "Market via Google Business Profile, local referral networks, and care conferences",
      "Collect deposits and signed care agreements before move-in",
      "Review financials monthly; adjust rates and costs quarterly",
    ],
    checklist: [
      "Pro forma updated with actual vs. projected",
      "Separate business bank account and bookkeeping system",
      "Marketing assets: photos, one-pager, referral email template",
    ],
  },
  {
    title: "System 8 — AI Automation Workflows",
    paragraphs: [
      "Garage2AFH integrates AI and automation so owners spend less time on repetitive admin and more time on growth and care quality.",
    ],
    bullets: [
      "Automate lead intake from website forms into your CRM or spreadsheet",
      "Use AI-assisted checklists for permit submittals and inspection prep",
      "Template generation for policies, care plans, and family communications",
      "Scheduled reminders for license renewals, fire tag expirations, training due dates",
      "Document scanning and naming conventions for instant audit readiness",
      "Bootcamp-style SOPs so new staff or VAs can follow systems without you",
    ],
    checklist: [
      "Core SOPs documented in Notion, Google Drive, or your PM tool",
      "Automation map: trigger → action → owner for each recurring task",
      "Weekly 30-minute systems review on your calendar",
    ],
  },
  {
    title: "90-Day Launch Roadmap",
    paragraphs: [
      "Use this phased roadmap to go from property identified to licensed and revenue-ready.",
    ],
    bullets: [
      "Days 1–14: Zoning confirmation, pro forma, entity setup, team assembly",
      "Days 15–45: Permits submitted, conversion build started, vendor contracts signed",
      "Days 46–75: Inspections passed, DSHS application submitted, policies finalized",
      "Days 76–90: Staff hired, marketing live, first placement conversations active",
    ],
  },
  {
    title: "Local Focus — Puget Sound Markets",
    paragraphs: [
      "Garage2AFH specializes in Kent, Auburn, Tumwater, Puyallup, and surrounding Puget Sound communities where demand for quality AFH placements remains strong.",
    ],
    bullets: [
      "Kent/Auburn: investor-friendly SFR stock, strong garage conversion potential",
      "Tumwater/Olympia: state capital proximity, steady referral networks",
      "Puyallup/Pierce County: growing senior population, verify local permit timelines",
      "Always confirm jurisdiction-specific amendments beyond state minimums",
    ],
  },
  {
    title: "Your Next Steps with Garage2AFH",
    paragraphs: [
      "You now have the complete systems map. Implementation is where profit and freedom are won.",
      "Garage2AFH offers DIY guides, AI automation templates, compliance-focused bootcamps, and contractor-ready renovation playbooks built for Washington AFH operators.",
      "Visit garage2afh.com or contact Garage2AFH LLC to schedule a strategy session for your next conversion or licensing project.",
    ],
    bullets: [
      "Pick ONE system to implement this week (start with zoning or permits)",
      "Assign an owner and deadline for each checklist item",
      "Book a quarterly review to tighten weak systems before they become crises",
    ],
  },
];
