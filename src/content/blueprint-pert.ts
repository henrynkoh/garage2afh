export type PertActivity = {
  id: string;
  name: string;
  durationDays: number;
  predecessor?: string;
  costRange: string;
  dailyTasks: string[];
};

export type SystemPertPlan = {
  systemNumber: number;
  title: string;
  costEstimateTotal: string;
  costBreakdown: string[];
  timelineOptimisticDays: number;
  timelineMostLikelyDays: number;
  timelinePessimisticDays: number;
  dependencies: string[];
  criticalPath: string;
  activities: PertActivity[];
};

export function calcPertExpectedDays(
  optimistic: number,
  mostLikely: number,
  pessimistic: number
): number {
  return Math.round((optimistic + 4 * mostLikely + pessimistic) / 6);
}

export const MASTER_PERT_SUMMARY = {
  title: "Master PERT — Full Project (Start to Revenue)",
  totalCostRange: "$43,000 – $166,000 (direct system costs, excl. property)",
  totalCostRangeNote:
    "Sum of Systems 1–8 direct costs. Turnkey garage conversion market bids in Puget Sound typically run $90,000 – $180,000 all-in (design, permits, utilities, GC markup, tax).",
  propertyAcquisitionNote:
    "Property purchase typically adds $350,000 – $650,000+ in Puget Sound submarkets.",
  timelineOptimisticDays: 90,
  timelineMostLikelyDays: 120,
  timelinePessimisticDays: 180,
  criticalPath:
    "Zoning → Permits → Conversion Build → Final Inspection → DSHS License → First Placement",
  systemSequence: [
    { system: 1, name: "Property Research & Zoning", days: "7–14", cost: "$500 – $2,500" },
    { system: 2, name: "Permits & Plan Review", days: "30–90", cost: "$3,000 – $15,000" },
    { system: 3, name: "Garage Conversion Build", days: "21–45", cost: "$35,000 – $120,000 (build direct; turnkey $90K–$180K)" },
    { system: 4, name: "WABO & DSHS Compliance", days: "14–45", cost: "$1,500 – $8,000" },
    { system: 5, name: "AFH Licensing", days: "30–60", cost: "$500 – $2,500" },
    { system: 6, name: "Staffing & Placements", days: "14–30", cost: "$2,000 – $10,000" },
    { system: 7, name: "Marketing & Financials", days: "14–30", cost: "$500 – $5,000" },
    { system: 8, name: "AI Automation", days: "7–14", cost: "$0 – $3,000" },
  ],
};

export const SYSTEM_PERT_PLANS: Record<number, SystemPertPlan> = {
  1: {
    systemNumber: 1,
    title: "Property Research & Zoning Validation",
    costEstimateTotal: "$500 – $2,500",
    costBreakdown: [
      "Parcel/title report: $150 – $400",
      "Zoning confirmation letter: $0 – $250",
      "Market comp analysis tools: $0 – $200/mo",
      "Pro forma consultant (optional): $300 – $1,500",
      "Site visit / inspector walkthrough: $200 – $500",
    ],
    timelineOptimisticDays: 7,
    timelineMostLikelyDays: 10,
    timelinePessimisticDays: 14,
    dependencies: ["None — project start"],
    criticalPath: "Parcel pull → Zoning confirm → Pro forma go/no-go",
    activities: [
      {
        id: "1A",
        name: "Market & parcel screening",
        durationDays: 3,
        costRange: "$0 – $200",
        dailyTasks: [
          "Day 1: Define target submarket (Kent/Auburn/Tumwater/Puyallup); set bed-count goal and budget ceiling",
          "Day 2: Pull 10–15 parcels on county GIS; filter by lot size, zoning code, and garage footprint",
          "Day 3: Shortlist 3–5 properties; run quick ARV and AFH private-pay rate comps",
        ],
      },
      {
        id: "1B",
        name: "Zoning & feasibility validation",
        durationDays: 4,
        predecessor: "1A",
        costRange: "$150 – $800",
        dailyTasks: [
          "Day 4: Call planning dept pre-app line; confirm AFH/adult care and ADU rules per parcel",
          "Day 5: Order preliminary title; note easements, HOA CC&Rs, and liens",
          "Day 6: Measure garage dimensions; sketch bed layout vs. DSHS sq ft minimums",
          "Day 7: Complete go/no-go scorecard; document risks in project log",
        ],
      },
      {
        id: "1C",
        name: "Financial model & decision",
        durationDays: 3,
        predecessor: "1B",
        costRange: "$350 – $1,500",
        dailyTasks: [
          "Day 8: Build pro forma: purchase + reno + 6-mo carry vs. placement revenue",
          "Day 9: Stress-test at 70% occupancy; confirm debt service coverage",
          "Day 10: Present decision memo to partners; lock target property or re-run search",
        ],
      },
    ],
  },
  2: {
    systemNumber: 2,
    title: "Permit & Plan Review Process",
    costEstimateTotal: "$3,000 – $15,000",
    costBreakdown: [
      "Architectural/drafting: $1,500 – $5,000",
      "Structural engineer (if needed): $800 – $2,500",
      "Building permit fees: $800 – $4,000",
      "Fire/alarm plan review: $300 – $1,500",
      "Plan check corrections (re-submittals): $0 – $2,000",
    ],
    timelineOptimisticDays: 30,
    timelineMostLikelyDays: 45,
    timelinePessimisticDays: 90,
    dependencies: ["System 1 — Zoning confirmed"],
    criticalPath: "Plans drafted → Engineer stamp → Permit submit → Approval",
    activities: [
      {
        id: "2A",
        name: "Design & pre-application",
        durationDays: 10,
        costRange: "$1,500 – $5,000",
        dailyTasks: [
          "Day 1: Kickoff with drafter; share zoning letter and target bed count",
          "Day 2: Draft garage-to-bedroom layout with egress dimensions marked",
          "Day 3: Add bathroom, hallway, and common-area plans per DSHS guidance",
          "Day 4: Schedule pre-app meeting with city building dept",
          "Day 5: Pre-app meeting; capture inspector notes and required corrections",
          "Day 6: Revise plans per pre-app feedback",
          "Day 7: Send plans to structural engineer if wall/slab changes required",
          "Day 8: Finalize electrical/plumbing fixture locations on plan",
          "Day 9: Compile submittal checklist (energy code, site plan, elevations)",
          "Day 10: Internal QA review — all sheets numbered and signed",
        ],
      },
      {
        id: "2B",
        name: "Permit submission & review",
        durationDays: 20,
        predecessor: "2A",
        costRange: "$800 – $4,000",
        dailyTasks: [
          "Day 11: Submit building permit application online or in person",
          "Day 12: Pay permit fees; log application number in project tracker",
          "Day 13–15: Monitor plan review status; respond to reviewer questions within 24 hrs",
          "Day 16: Receive correction letter; assign fixes to drafter",
          "Day 17: Re-submit corrected plans",
          "Day 18–25: Follow up every 3 business days until approved",
          "Day 26–30: Receive approved stamped plans; distribute to GC and subs",
        ],
      },
      {
        id: "2C",
        name: "Trade permits & inspection schedule",
        durationDays: 15,
        predecessor: "2B",
        costRange: "$400 – $2,000",
        dailyTasks: [
          "Day 31: Pull electrical, plumbing, and mechanical permits",
          "Day 32: Submit fire alarm/sprinkler plans if jurisdiction requires",
          "Day 33: Build inspection sequence chart (rough → insulation → drywall → final)",
          "Day 34: Share inspection calendar with GC; assign responsible party per trade",
          "Day 35–45: Hold weekly permit status standup until all trade permits active",
        ],
      },
    ],
  },
  3: {
    systemNumber: 3,
    title: "Garage-to-Bedroom / ADU Conversion Build",
    costEstimateTotal: "$35,000 – $120,000",
    costBreakdown: [
      "Demolition & framing: $8,000 – $25,000",
      "Egress windows & doors: $2,500 – $8,000",
      "Electrical & HVAC: $6,000 – $18,000",
      "Plumbing & bathroom: $5,000 – $15,000",
      "Insulation, drywall, finishes: $8,000 – $25,000",
      "GC overhead & contingency (10–15%): $5,000 – $15,000",
    ],
    timelineOptimisticDays: 21,
    timelineMostLikelyDays: 30,
    timelinePessimisticDays: 45,
    dependencies: ["System 2 — Permits approved"],
    criticalPath: "Demo → Framing → Rough MEP → Inspections → Finishes → Final",
    activities: [
      {
        id: "3A",
        name: "Mobilization & demolition",
        durationDays: 3,
        costRange: "$2,000 – $6,000",
        dailyTasks: [
          "Day 1: Site protection, dumpster, temp power; post permit card on site",
          "Day 2: Demo garage door, drywall, and non-structural elements per plan",
          "Day 3: Frame new walls, headers, and egress openings; GC daily photo log",
        ],
      },
      {
        id: "3B",
        name: "Rough mechanical & inspections",
        durationDays: 12,
        predecessor: "3A",
        costRange: "$15,000 – $45,000",
        dailyTasks: [
          "Day 4: Rough electrical — outlets, lighting, smoke/CO hardwire homerun",
          "Day 5: Rough plumbing — bathroom supply/drain; pressure test",
          "Day 6: HVAC rough-in; verify heat source per room",
          "Day 7: Insulation and vapor barrier installation",
          "Day 8: Schedule & pass rough electrical inspection",
          "Day 9: Schedule & pass rough plumbing inspection",
          "Day 10: Schedule & pass framing inspection",
          "Day 11–12: Fire blocking and penetration sealing per code",
          "Day 13–15: Drywall hang, tape, mud; moisture-sensitive areas sealed",
        ],
      },
      {
        id: "3C",
        name: "Finishes & punch list",
        durationDays: 15,
        predecessor: "3B",
        costRange: "$18,000 – $69,000",
        dailyTasks: [
          "Day 16–18: Paint, flooring, trim, doors, and hardware install",
          "Day 19: Bathroom fixtures, grab bars, ADA hardware per plan",
          "Day 20: Egress window install and operation test — document clear opening",
          "Day 21: Final electrical devices and panel labeling",
          "Day 22–25: Punch list walkthrough with GC; assign 48-hr closeout items",
          "Day 26–30: Final building inspection; collect signed job card / CO if issued",
        ],
      },
    ],
  },
  4: {
    systemNumber: 4,
    title: "WABO & DSHS Compliance Systems",
    costEstimateTotal: "$1,500 – $8,000",
    costBreakdown: [
      "Policy & procedure manual: $300 – $1,500",
      "Fire extinguisher/supplies: $200 – $600",
      "WABO/fire marshal fees (if applicable): $0 – $1,500",
      "Compliance consultant (optional): $500 – $3,000",
      "Binder setup, signage, safety equipment: $500 – $1,400",
    ],
    timelineOptimisticDays: 14,
    timelineMostLikelyDays: 21,
    timelinePessimisticDays: 45,
    dependencies: ["System 3 — Build substantially complete"],
    criticalPath: "Policies drafted → Physical plant ready → DSHS packet prep",
    activities: [
      {
        id: "4A",
        name: "Policy & documentation setup",
        durationDays: 7,
        costRange: "$300 – $2,000",
        dailyTasks: [
          "Day 1: Download current DSHS AFH licensing standards; highlight applicable sections",
          "Day 2: Draft infection control, medication, incident, and evacuation policies",
          "Day 3: Customize emergency/disaster plan for your floor plan",
          "Day 4: Create resident file templates and staff training logs",
          "Day 5: Build physical compliance binder with tabs; mirror in Google Drive",
          "Day 6: Install required signage, extinguishers, and emergency lighting checks",
          "Day 7: Internal mock audit using DSHS home study checklist",
        ],
      },
      {
        id: "4B",
        name: "Physical plant & WABO readiness",
        durationDays: 7,
        predecessor: "4A",
        costRange: "$500 – $3,000",
        dailyTasks: [
          "Day 8: Verify bedroom sq ft, ceiling height, and egress per license type",
          "Day 9: Test all smoke/CO alarms; document battery and interconnect dates",
          "Day 10: Confirm bathroom ratio and grab bar placement",
          "Day 11: Schedule WABO or fire marshal visit if triggered by jurisdiction",
          "Day 12: Address any WABO/fire findings within 48 hours",
          "Day 13: Final cleanliness and safety walkthrough with administrator",
          "Day 14: Lock compliance binder version 1.0 — ready for DSHS submission",
        ],
      },
    ],
  },
  5: {
    systemNumber: 5,
    title: "AFH Licensing & Renewal",
    costEstimateTotal: "$500 – $2,500 (initial)",
    costBreakdown: [
      "DSHS application fee: $0 – $500 (verify current schedule)",
      "Background check fees: $50 – $150 per person",
      "Administrator training/CE: $100 – $500",
      "Renewal reserve (annual): $200 – $800",
    ],
    timelineOptimisticDays: 30,
    timelineMostLikelyDays: 45,
    timelinePessimisticDays: 60,
    dependencies: ["System 4 — Compliance binder complete"],
    criticalPath: "Application submit → Background clear → Home study → License issued",
    activities: [
      {
        id: "5A",
        name: "Application & background checks",
        durationDays: 10,
        costRange: "$200 – $800",
        dailyTasks: [
          "Day 1: Register business entity; obtain EIN and WA state business license",
          "Day 2: Complete DSHS AFH license application online",
          "Day 3: Submit administrator qualification documents",
          "Day 4: Initiate background checks for all household members and staff",
          "Day 5: Upload floor plan, evacuation diagram, and policy manual",
          "Day 6–10: Track application status; respond to DSHS requests within 24 hrs",
        ],
      },
      {
        id: "5B",
        name: "Home study & license issuance",
        durationDays: 35,
        predecessor: "5A",
        costRange: "$300 – $1,700",
        dailyTasks: [
          "Day 11–15: Schedule DSHS home study; run full mock inspection",
          "Day 16: Home study visit — accompany inspector with binder and floor plan",
          "Day 17–21: Correct any deficiencies; submit evidence of corrections",
          "Day 22–35: Follow up weekly with licensor until approval",
          "Day 36–45: Receive license certificate; scan and file; update marketing materials",
        ],
      },
    ],
  },
  6: {
    systemNumber: 6,
    title: "Staffing, Training & Placements",
    costEstimateTotal: "$2,000 – $10,000 (pre-revenue)",
    costBreakdown: [
      "Recruiting (Indeed, agencies): $200 – $1,500",
      "Background checks & onboarding: $100 – $400 per hire",
      "CPR/first aid training: $50 – $150 per staff",
      "Uniforms/supplies: $200 – $500",
      "Placement networking (events, ads): $500 – $2,000",
    ],
    timelineOptimisticDays: 14,
    timelineMostLikelyDays: 21,
    timelinePessimisticDays: 30,
    dependencies: ["System 5 — License pending or issued"],
    criticalPath: "Job posts → Hire → Train → Referral outreach → First placement",
    activities: [
      {
        id: "6A",
        name: "Recruit & onboard staff",
        durationDays: 10,
        costRange: "$1,000 – $5,000",
        dailyTasks: [
          "Day 1: Write job descriptions and pay ranges; post on Indeed and local CNA networks",
          "Day 2: Screen applicants; schedule 5–8 phone interviews",
          "Day 3–4: In-person interviews; check references",
          "Day 5: Extend offer; start background check and TB test",
          "Day 6: Orientation day — policies, reporting, emergency procedures",
          "Day 7: CPR/first aid scheduling; dementia care module assignment",
          "Day 8–10: Shadow shifts with administrator; sign acknowledgment forms",
        ],
      },
      {
        id: "6B",
        name: "Placement pipeline activation",
        durationDays: 14,
        predecessor: "6A",
        costRange: "$500 – $5,000",
        dailyTasks: [
          "Day 11: Build referral list — hospitals, SWs, hospice, VA, placement agencies",
          "Day 12: Send introduction email with one-pager, rates, and bed availability",
          "Day 13: Attend care manager meeting or senior resource fair",
          "Day 14: Follow up 10 warm contacts; log in CRM",
          "Day 15–17: Conduct family tours; send care agreement templates",
          "Day 18–21: Close first placement — deposit, care plan, move-in date scheduled",
        ],
      },
    ],
  },
  7: {
    systemNumber: 7,
    title: "Marketing, Placements & Financials",
    costEstimateTotal: "$500 – $5,000 (launch phase)",
    costBreakdown: [
      "Google Business Profile / website: $0 – $1,500",
      "Photography & one-pager design: $200 – $800",
      "QuickBooks or bookkeeping setup: $0 – $500",
      "Insurance (GL, property, professional): $200 – $800/mo",
      "Launch ads (optional): $300 – $2,000",
    ],
    timelineOptimisticDays: 14,
    timelineMostLikelyDays: 21,
    timelinePessimisticDays: 30,
    dependencies: ["System 6 — Staff in place or hiring parallel"],
    criticalPath: "Entity banking → Rate sheet → Marketing live → P&L baseline",
    activities: [
      {
        id: "7A",
        name: "Financial infrastructure",
        durationDays: 5,
        costRange: "$0 – $1,000",
        dailyTasks: [
          "Day 1: Open business checking; link to QuickBooks or Wave",
          "Day 2: Set chart of accounts — rent, food, payroll, utilities, capex",
          "Day 3: Build rate sheet — private pay and Medicaid if applicable",
          "Day 4: Create monthly P&L template with per-bed revenue targets",
          "Day 5: Set up payroll schedule and tax withholding",
        ],
      },
      {
        id: "7B",
        name: "Marketing launch",
        durationDays: 10,
        predecessor: "7A",
        costRange: "$500 – $4,000",
        dailyTasks: [
          "Day 6: Professional photos of rooms, bathroom, common areas",
          "Day 7: Publish Google Business Profile; request initial reviews from partners",
          "Day 8: Launch simple website or landing page with lead form",
          "Day 9: Print referral one-pager; deliver to 20 local referral sources",
          "Day 10: Post on Nextdoor, Facebook groups (where permitted), and senior directories",
          "Day 11–14: Weekly referral follow-up; track cost-per-lead",
          "Day 15–21: Review P&L vs. pro forma; adjust rates or costs",
        ],
      },
    ],
  },
  8: {
    systemNumber: 8,
    title: "AI Automation & Operations Workflows",
    costEstimateTotal: "$0 – $3,000",
    costBreakdown: [
      "Notion/Google Workspace: $0 – $150/mo",
      "Zapier/Make automation: $0 – $50/mo",
      "CRM (HubSpot free tier, etc.): $0 – $100/mo",
      "AI tools (ChatGPT, etc.): $0 – $60/mo",
      "VA setup (optional one-time): $500 – $2,000",
    ],
    timelineOptimisticDays: 7,
    timelineMostLikelyDays: 10,
    timelinePessimisticDays: 14,
    dependencies: ["Systems 1–7 — operational baseline defined"],
    criticalPath: "SOPs → Automations → Reminders → Weekly review cadence",
    activities: [
      {
        id: "8A",
        name: "SOP documentation",
        durationDays: 4,
        costRange: "$0 – $500",
        dailyTasks: [
          "Day 1: Map recurring tasks — permits, inspections, licensing, payroll, referrals",
          "Day 2: Write SOPs for top 10 tasks in Notion or Google Docs",
          "Day 3: Create checklist templates for inspection prep and DSHS audits",
          "Day 4: Record 5-min Loom videos for staff on critical procedures",
        ],
      },
      {
        id: "8B",
        name: "Automation & reminders",
        durationDays: 6,
        predecessor: "8A",
        costRange: "$0 – $2,500",
        dailyTasks: [
          "Day 5: Connect website lead form → CRM/spreadsheet via Zapier",
          "Day 6: Set license renewal, fire tag, and training due-date reminders",
          "Day 7: Build AI prompt library for policy drafts and family update emails",
          "Day 8: Automate document naming — address_permit_date format",
          "Day 9: Schedule weekly 30-min systems review on calendar",
          "Day 10: Assign VA or ops manager to maintain automation map",
        ],
      },
    ],
  },
};

export const ROADMAP_PERT = {
  title: "90-Day Launch Roadmap — PERT Daily Schedule",
  costEstimateTotal: MASTER_PERT_SUMMARY.totalCostRange,
  timelineDays: 90,
  phases: [
    {
      days: "Days 1–14",
      focus: "System 1 — Property & Zoning",
      dailyHighlights: [
        "Days 1–3: Market screening and parcel shortlist",
        "Days 4–7: Zoning calls, title review, layout sketch",
        "Days 8–10: Pro forma and go/no-go decision",
        "Days 11–14: Lock property (offer/UC) or restart search; assemble team",
      ],
      cost: "$500 – $2,500",
    },
    {
      days: "Days 15–45",
      focus: "Systems 2–3 — Permits & Build",
      dailyHighlights: [
        "Days 15–24: Plans, pre-app, engineer, permit submit",
        "Days 25–45: Construction — demo through rough inspections",
        "Weekly: GC standup every Monday; permit status every Wednesday",
      ],
      cost: "$38,000 – $135,000",
    },
    {
      days: "Days 46–75",
      focus: "Systems 3–5 — Finishes, Compliance, Licensing",
      dailyHighlights: [
        "Days 46–55: Finishes, final inspection, CO",
        "Days 56–63: Compliance binder, mock audit, DSHS application",
        "Days 64–75: Home study prep, staff hiring, background checks",
      ],
      cost: "$2,000 – $10,500",
    },
    {
      days: "Days 76–90",
      focus: "Systems 6–8 — Staff, Marketing, Automation",
      dailyHighlights: [
        "Days 76–82: Marketing launch, referral outreach, tours",
        "Days 83–87: First placement conversations and care agreements",
        "Days 88–90: P&L review, automation live, 90-day retrospective",
      ],
      cost: "$2,500 – $18,000",
    },
  ],
};

export function getSystemNumberFromTitle(title: string): number | null {
  const match = title.match(/^System (\d+)/);
  return match ? parseInt(match[1], 10) : null;
}
