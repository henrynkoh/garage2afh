export const SCENARIO_A_OVERVIEW = {
  title: "Scenario A — Owner-Managed Garage AFH Conversion",
  subtitle: "How to register as your own General Contractor in Washington State",
  summary: [
    "Scenario A ($55,094 – $166,114 verified range) assumes you coordinate subcontractors directly — materials, licensed trades, permits, design, and utilities — without paying an outside GC markup of 15–25%.",
    "In Washington State, this path is legally viable when you register as a General Contractor with the Department of Labor & Industries (L&I) under RCW 18.27. Washington uses contractor registration — not a trade exam or experience-based license like many states.",
    "Garage-to-AFH conversion work falls under general construction. No special GC endorsement is required, but electrical, plumbing, HVAC, and other specialty work must be performed by appropriately licensed subs or specialty contractors.",
  ],
  scenarioCostRange: { low: 55094, high: 166114 },
  officialSources: [
    { label: "L&I — Register as a Contractor", url: "https://lni.wa.gov/licensing-permits/contractors/register-as-a-contractor" },
    { label: "L&I — Verify a Contractor", url: "https://secure.lni.wa.gov/verify" },
    { label: "Application Form F625-001-000", url: "https://lni.wa.gov/licensing-permits/contractors/register-as-a-contractor" },
    { label: "RCW 18.27 — Contractor Registration", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=18.27" },
    { label: "WA DOR — Business Licensing", url: "https://dor.wa.gov/open-business/apply-business-license" },
  ],
  contact: {
    lniPhone: "1-800-647-0982",
    note: "Confirm current fees and processing times at lni.wa.gov before submitting.",
  },
};

export const WA_GC_KEY_FACTS = {
  title: "Washington GC Registration — Key Facts (2026)",
  facts: [
    "Registration with L&I — not a traditional license with trade exams or continuing education for standard GC registration.",
    "No proof of prior construction experience required for general contractor registration.",
    "No business/law exam required for standard GC registration.",
    "Must be at least 18 years old; unsatisfied judgments or certain prior violations can result in denial.",
    "Registration number must appear on all advertising, bids, and contracts.",
    "Working unregistered on projects over $2,000 can result in fines up to $10,000+, stop-work orders, and other penalties.",
    "Annual renewal required; registration must stay active with current bond and insurance.",
  ],
};

export const GC_REGISTRATION_STEPS = [
  {
    step: 1,
    title: "Register Your Business",
    timeline: "1–7 days (online); faster in person at DOR",
    costLow: 200,
    costHigh: 800,
    tasks: [
      "File a business license application with the Washington Department of Revenue (DOR) and obtain a Unified Business Identifier (UBI) number.",
      "Choose a business structure: sole proprietorship, LLC, or corporation. LLCs and corporations register with the Secretary of State first (sos.wa.gov).",
      "Obtain an EIN from the IRS (instant online at irs.gov) if forming an LLC/corp or hiring employees.",
      "If you have employees — or plan to within 90 days — open a workers' compensation account with L&I.",
      "Apply for city/county business license in your jurisdiction (Kent, Auburn, Puyallup, Tumwater, etc.).",
    ],
    links: [
      { label: "WA DOR — Apply for Business License", url: "https://dor.wa.gov/open-business/apply-business-license" },
      { label: "WA Secretary of State", url: "https://www.sos.wa.gov/corporations-charities" },
    ],
  },
  {
    step: 2,
    title: "Purchase Surety Bond",
    timeline: "3–10 days (same-day with good credit)",
    costLow: 300,
    costHigh: 1500,
    tasks: [
      "Purchase a Washington Continuous Contractor Surety Bond: $30,000 for general contractors ($15,000 for specialty contractors).",
      "Bond must match your exact registered business name — character-for-character.",
      "Premium is annual (not the full $30,000 face value). Good credit often yields $300–$600/year.",
      "Alternative: assigned savings account at L&I — less common, ties up capital.",
      "Shop 2–3 surety agents; mention GC registration for residential garage/ADU work.",
    ],
    links: [
      { label: "L&I — Bond Requirements", url: "https://lni.wa.gov/licensing-permits/contractors/register-as-a-contractor" },
    ],
  },
  {
    step: 3,
    title: "Obtain General Liability Insurance",
    timeline: "3–10 days",
    costLow: 1000,
    costHigh: 5000,
    tasks: [
      "Minimum: $200,000 public liability + $50,000 property damage, OR $250,000 combined single limit.",
      "Recommended for garage/AFH work: $500,000–$1,000,000 — often only modestly more expensive.",
      "Policy named insured must exactly match your registered business name.",
      "L&I must be listed as certificate holder on the insurance certificate.",
      "Request a Certificate of Insurance (COI) formatted for L&I contractor registration.",
    ],
    links: [],
  },
  {
    step: 4,
    title: "Submit L&I Contractor Registration Application",
    timeline: "1–4 weeks (in-person often fastest)",
    costLow: 151,
    costHigh: 151,
    tasks: [
      "Complete Application for Contractor Registration (Form F625-001-000).",
      "All principal owners, officers, and partners must complete affidavits with SSN/ITIN, date of birth, and address — signatures notarized.",
      "Gather: completed application, surety bond, insurance certificate, $150.20 registration fee (verify current fee at lni.wa.gov).",
      "Submit in person at an L&I office (recommended for speed — many report same-day or next-day processing).",
      "Mail submission also accepted; allow 2–4+ weeks depending on backlog.",
      "Once approved, confirm active status at secure.lni.wa.gov/verify before bidding or starting work.",
    ],
    links: [
      { label: "L&I Office Locations", url: "https://lni.wa.gov/about-lni/contact-lni" },
    ],
  },
  {
    step: 5,
    title: "Compliance, Renewal & Local Requirements",
    timeline: "Ongoing — annual renewal",
    costLow: 150,
    costHigh: 150,
    tasks: [
      "Renew registration annually (~$150 fee; verify current amount). Update bond and insurance each renewal.",
      "Display registration number on all ads, bids, contracts, and vehicles as required.",
      "Provide model disclosure statements for residential jobs as required by RCW 18.27.",
      "Prime contractors may have liability for subcontractors' workers' compensation in certain cases — verify with L&I.",
      "Check local city/county permit, zoning, and business license requirements per project.",
      "Subcontract licensed trades: electrical (01), plumbing (63), HVAC (06), etc. — verify at L&I Verify tool.",
    ],
    links: [
      { label: "King County Permits", url: "https://kingcounty.gov/depts/local-services/permits.aspx" },
      { label: "Pierce County Planning", url: "https://www.piercecountywa.gov/903/Planning-and-Public-Works" },
    ],
  },
];

export const GC_STARTUP_TIMELINE = {
  title: "Realistic Timeline — Registration to First Bid",
  optimisticWeeks: 1,
  typicalWeeksLow: 2,
  typicalWeeksHigh: 6,
  phases: [
    { phase: "Business setup (DOR UBI, SOS, EIN)", days: "1–7 days online; 1–2 weeks if forming LLC" },
    { phase: "Bond & insurance quotes + purchase", days: "3–10 days" },
    { phase: "L&I application + processing", days: "1–4 weeks (in-person faster)" },
    { phase: "Local business license + first permit prep", days: "1–2 weeks parallel" },
    { phase: "Ready to bid / pull permits", days: "Total: 2–6 weeks typical" },
  ],
  proTip:
    "Visit a local L&I office (Tukwila, Tacoma, Olympia) with all documents complete. Many applicants report same-day or next-day registration when submitting in person.",
};

export const GC_STARTUP_COSTS = {
  title: "GC Registration Startup Costs (2026)",
  totalLow: 2000,
  totalHigh: 8000,
  annualOngoingLow: 2000,
  annualOngoingHigh: 7000,
  lineItems: [
    { item: "L&I registration fee (initial)", low: 150, high: 151, frequency: "one-time" },
    { item: "Surety bond premium ($30K GC bond)", low: 300, high: 1500, frequency: "annual" },
    { item: "General liability insurance (min $250K CSL)", low: 1000, high: 5000, frequency: "annual" },
    { item: "Business formation / UBI / SOS filing", low: 200, high: 800, frequency: "one-time" },
    { item: "Notary, copies, misc. application costs", low: 50, high: 200, frequency: "one-time" },
    { item: "Local city business license", low: 100, high: 500, frequency: "annual" },
    { item: "Initial marketing / tools / vehicle wrap (optional)", low: 200, high: 1000, frequency: "one-time" },
  ],
  notIncluded: [
    "Workers' compensation premiums (required when you have employees)",
    "Project permits, plans, and inspection fees (per garage conversion)",
    "WABO/DSHS AFH compliance costs (separate from GC registration)",
    "Tools, vehicles, and project materials",
  ],
};

export const SPECIALTY_TRADES_WA = [
  { trade: "Electrical", license: "01 Electrical Contractor", requirement: "Separate L&I electrical license + exam for contractor; sub to licensed electrician" },
  { trade: "Plumbing", license: "63 Plumbing Contractor", requirement: "Separate plumbing contractor registration; sub for rough/finish plumbing" },
  { trade: "HVAC / Refrigeration", license: "06 HVAC/Refrigeration", requirement: "Separate license for mini-split and mechanical work" },
  { trade: "Boilers", license: "Boiler specialty", requirement: "Separate if boiler work involved" },
  { trade: "Asbestos abatement", license: "Asbestos specialty", requirement: "Required for pre-1981 demo with asbestos" },
  { trade: "Elevators", license: "Elevator specialty", requirement: "Not typical for garage conversion" },
  { trade: "Mobile home setup", license: "Mobile home specialty", requirement: "Not applicable to garage AFH" },
  { trade: "Framing, drywall, paint, flooring", license: "GC registration covers", requirement: "You may self-perform or sub under your GC registration" },
];

export const OWNER_MANAGED_DAILY_PLAYBOOK = {
  title: "Owner-Managed GC — Daily Role on a Garage AFH Conversion",
  weeks: [
    {
      week: "Week 1 — Registration & Project Setup",
      tasks: [
        "Confirm L&I registration active in Verify tool; print registration card",
        "Pull business license for project city (Kent, Auburn, etc.)",
        "Open dedicated project bank account and spreadsheet/CRM tracker",
        "Issue RFP to 3 framing, electrical, plumbing, and HVAC subs",
        "Schedule pre-app meeting with building department",
      ],
    },
    {
      week: "Weeks 2–4 — Permits & Sub Awards",
      tasks: [
        "Submit permit application with architect/drafter plans",
        "Verify each sub's L&I registration and insurance COI before contract",
        "Sign subcontracts with scope, schedule, payment milestones, and lien waiver terms",
        "Order long-lead materials (egress windows, mini-split, doors)",
        "Post registration number on job site signage as required",
      ],
    },
    {
      week: "Weeks 5–8 — Construction Coordination",
      tasks: [
        "Daily 15-min standup or text check-in with active trades",
        "Schedule inspections in sequence: rough framing → electrical → plumbing → mechanical → insulation → drywall → final",
        "Document every inspection pass/fail with photos and inspector name",
        "Reject work that doesn't match approved plans before next trade mobilizes",
        "Pay subs only on milestone completion with signed lien releases",
      ],
    },
    {
      week: "Weeks 9–12 — Closeout & AFH Readiness",
      tasks: [
        "Final building inspection and certificate of occupancy (if issued)",
        "Punch list walkthrough with subs; withhold final 10% until complete",
        "Compile compliance binder for DSHS: plans, permits, inspection cards, warranties",
        "Deep clean before DSHS home study",
        "Update L&I Verify profile and marketing with completed project photos",
      ],
    },
  ],
};

export const LOCAL_LNI_OFFICES = [
  { city: "Tukwila (Seattle area)", address: "3028 S 144th St, Tukwila, WA 98168", serves: "King County — Kent, Auburn, Seattle" },
  { city: "Tacoma", address: "12817 Golden Given Rd E, Tacoma, WA 98445", serves: "Pierce County — Puyallup, Tacoma" },
  { city: "Olympia", address: "7273 Linderson Way SW, Tumwater, WA 98501", serves: "Thurston County — Tumwater, Olympia, Centralia" },
];

export const SCENARIO_A_NEXT_STEPS = [
  "Get DOR/UBI and business structure sorted (LLC recommended for AFH property holdings).",
  "Contact 2–3 surety bond and liability insurance agents — mention GC for garage/AFH residential work.",
  "Download Form F625-001-000; complete owner affidavits and notarize.",
  "Submit in person at nearest L&I office with bond, insurance COI, and fee.",
  "Once active in Verify tool, update Garage2AFH marketing with registration number.",
  "Run Scenario A cost model on your first Kent/Auburn/Tumwater garage conversion.",
  "Subcontract all electrical, plumbing, and HVAC — never self-perform licensed trades without proper endorsement.",
];

export const SCENARIO_A_VS_B = {
  title: "Scenario A (Owner GC) vs Scenario B (Hire Outside GC)",
  rows: [
    { factor: "Upfront registration cost", scenarioA: "$2,000 – $8,000 (one-time + annual)", scenarioB: "$0 (GC carries bond/insurance)" },
    { factor: "Project cost range", scenarioA: "$55,094 – $166,114", scenarioB: "$68,906 – $219,907 (or $90K–$180K turnkey)" },
    { factor: "Your time commitment", scenarioA: "High — daily coordination", scenarioB: "Low — GC manages subs" },
    { factor: "Liability exposure", scenarioA: "You are the prime contractor", scenarioB: "GC holds primary liability" },
    { factor: "Best for", scenarioA: "AFH investors doing 2+ projects/year", scenarioB: "First-time or single-project owners" },
    { factor: "Profit potential", scenarioA: "Keep 15–25% GC margin yourself", scenarioB: "Pay GC margin to third party" },
  ],
};
