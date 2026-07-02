export type LaborDiscoverySource = {
  source: string;
  type: string;
  url: string;
  bestFor: string;
  notes: string;
};

export type LaborTradeRow = {
  category: string;
  trade: string;
  contractorType: "General Contractor" | "Specialty Subcontractor" | "Consultant" | "Handyman (limited scope)";
  hourlyRateLow: number;
  hourlyRateHigh: number;
  manHoursLow: number;
  manHoursHigh: number;
  projectCostLow: number;
  projectCostHigh: number;
  crewTypical: string;
  waLicense: string;
  sourcingChannels: string[];
  hiringNotes: string;
};

export type LaborProviderListing = {
  rank: number;
  name: string;
  trade: string;
  location: string;
  contact: string;
  website: string;
  hourlyOrFee: string;
  notes: string;
};

export const LABOR_DISCOVERY_SOURCES: LaborDiscoverySource[] = [
  {
    source: "WA L&I Contractor Verify",
    type: "Official license lookup",
    url: "https://secure.lni.wa.gov/verify",
    bestFor: "Verify active license, bond, insurance before any hire",
    notes: "Required first step — search by company name or UBI. Confirm specialty endorsement (electrical, plumbing, etc.).",
  },
  {
    source: "Facebook — PNW Home Improvement & Contractors",
    type: "Social community",
    url: "https://www.facebook.com/groups/",
    bestFor: "Crowd-sourced GC/sub referrals, project photos, red-flag warnings",
    notes: "Search groups: 'Seattle Homeowners', 'Tacoma Remodel & Renovation', 'PNW ADU Builders', 'Kent WA Community', 'Pierce County Contractors'. Request 3 references + L&I number in DMs.",
  },
  {
    source: "Facebook — Carpenter & Handyman Networks",
    type: "Trade community",
    url: "https://www.facebook.com/groups/",
    bestFor: "Framing carpenters, finish carpenters, small-scope handyman",
    notes: "Groups: 'Washington State Carpenters', 'Seattle Handyman Services', 'Puget Sound Remodelers'. WA requires contractor registration for projects $2,000+ (RCW 18.27) — licensed trades always required for permitted electrical/plumbing/HVAC.",
  },
  {
    source: "Nextdoor",
    type: "Neighborhood referrals",
    url: "https://nextdoor.com",
    bestFor: "Hyper-local Kent, Auburn, Puyallup, Tumwater contractor recommendations",
    notes: "Filter by neighborhood; look for AFH/garage conversion mentions. Cross-check every referral on L&I.",
  },
  {
    source: "Angi (formerly HomeAdvisor)",
    type: "Lead marketplace",
    url: "https://www.angi.com",
    bestFor: "Multi-trade quotes with review history",
    notes: "Good for comparing 3+ bids per trade. Expect $85–$165/hr GC range for small scopes.",
  },
  {
    source: "Thumbtack",
    type: "On-demand pros",
    url: "https://www.thumbtack.com",
    bestFor: "Quick quotes for single trades (paint, flooring, drywall)",
    notes: "Useful for punch-list and finish trades; verify license for electrical/plumbing/HVAC.",
  },
  {
    source: "BuildZoom",
    type: "Permit history database",
    url: "https://www.buildzoom.com",
    bestFor: "Find GCs with repeat garage/ADU permits in your city",
    notes: "Search property address or contractor name — shows permit pull history.",
  },
  {
    source: "Houzz Pro Directory",
    type: "Design-build marketplace",
    url: "https://www.houzz.com/professionals",
    bestFor: "Design-build GCs, remodelers with portfolio photos",
    notes: "Filter by 'Garage Conversion' and 'ADU' near Kent/Tacoma.",
  },
  {
    source: "Master Builders Association of King & Snohomish Counties",
    type: "Trade association",
    url: "https://www.mbaks.com",
    bestFor: "Vetted member GCs and subs in King County",
    notes: "Member directory includes remodel specialists.",
  },
  {
    source: "Tacoma-Pierce County HBAGC",
    type: "Trade association",
    url: "https://www.tpchbagc.org",
    bestFor: "Pierce County (Puyallup, Tacoma) contractor referrals",
    notes: "Local builders association — good for South Sound AFH corridor.",
  },
  {
    source: "IBEW Local 46 / UA Local 32",
    type: "Union hall",
    url: "https://www.ibew46.com",
    bestFor: "Licensed union electricians and plumbers",
    notes: "Higher hourly rates ($95–$145/hr) but code-compliant work for AFH inspections.",
  },
  {
    source: "Craigslist Seattle / Tacoma Services",
    type: "Classifieds",
    url: "https://seattle.craigslist.org",
    bestFor: "Budget subs for demo, haul-away, cleanup only",
    notes: "High risk — use only for unlicensed-scope work (demo/haul). Never hire unlicensed electrical/plumbing.",
  },
];

export const LABOR_TRADES: LaborTradeRow[] = [
  {
    category: "Project Leadership",
    trade: "General Contractor (GC) — full garage conversion",
    contractorType: "General Contractor",
    hourlyRateLow: 85,
    hourlyRateHigh: 165,
    manHoursLow: 80,
    manHoursHigh: 200,
    projectCostLow: 8500,
    projectCostHigh: 33000,
    crewTypical: "1 GC + 1 super + rotating subs",
    waLicense: "WA GC license (L&I) required for projects >$2,000",
    sourcingChannels: ["BuildZoom", "Angi", "MBAKS", "Nextdoor", "Facebook PNW Contractors"],
    hiringNotes: "GC fee typically 15–25% of hard costs OR time-and-materials. Single point of accountability for AFH inspection sequence.",
  },
  {
    category: "Project Leadership",
    trade: "GC Project Management / Owner's Rep",
    contractorType: "General Contractor",
    hourlyRateLow: 75,
    hourlyRateHigh: 125,
    manHoursLow: 40,
    manHoursHigh: 80,
    projectCostLow: 3000,
    projectCostHigh: 10000,
    crewTypical: "1 PM, part-time on site",
    waLicense: "GC or construction management firm",
    sourcingChannels: ["Angi", "Houzz", "Referral from architect"],
    hiringNotes: "Use if you self-perform sub hiring but need permit/inspection coordination.",
  },
  {
    category: "Site & Demo",
    trade: "Demolition & haul-away (garage door, drywall, debris)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 45,
    hourlyRateHigh: 75,
    manHoursLow: 16,
    manHoursHigh: 32,
    projectCostLow: 1200,
    projectCostHigh: 3500,
    crewTypical: "2 laborers + dumpster",
    waLicense: "No license if <$2,000; GC oversees larger scope",
    sourcingChannels: ["Craigslist", "Facebook", "Thumbtack", "Nextdoor"],
    hiringNotes: "Day 1–2 of build. Include dumpster rental ($450–$750) in project cost.",
  },
  {
    category: "Framing & Structural",
    trade: "Framing carpenter (wall infill, headers, egress opening)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 55,
    hourlyRateHigh: 95,
    manHoursLow: 48,
    manHoursHigh: 96,
    projectCostLow: 3500,
    projectCostHigh: 9500,
    crewTypical: "2 carpenters × 3–6 days",
    waLicense: "GC or registered specialty contractor",
    sourcingChannels: ["Facebook Carpenters", "MBAKS", "Parr Lumber Pro desk referrals"],
    hiringNotes: "Critical for garage door infill and egress rough opening — must match engineered plan.",
  },
  {
    category: "Framing & Structural",
    trade: "Structural engineer (stamp & calc package)",
    contractorType: "Consultant",
    hourlyRateLow: 150,
    hourlyRateHigh: 250,
    manHoursLow: 8,
    manHoursHigh: 20,
    projectCostLow: 800,
    projectCostHigh: 2500,
    crewTypical: "PE review + sealed calcs",
    waLicense: "WA Professional Engineer license",
    sourcingChannels: ["Architect referral", "BuildZoom", "Angi"],
    hiringNotes: "Required when removing garage door wall or modifying load-bearing elements.",
  },
  {
    category: "Egress & Windows",
    trade: "Window installer (egress casement + well)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 55,
    hourlyRateHigh: 85,
    manHoursLow: 12,
    manHoursHigh: 24,
    projectCostLow: 800,
    projectCostHigh: 2200,
    crewTypical: "2 installers × 1–2 days",
    waLicense: "GC or specialty contractor",
    sourcingChannels: ["Dunn Lumber install pros", "Parr Lumber", "Thumbtack"],
    hiringNotes: "Must verify net clear opening meets IRC egress — document with photos for inspector.",
  },
  {
    category: "Egress & Windows",
    trade: "Door installer (exterior + interior pre-hung)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 50,
    hourlyRateHigh: 80,
    manHoursLow: 8,
    manHoursHigh: 16,
    projectCostLow: 600,
    projectCostHigh: 1800,
    crewTypical: "1–2 carpenters",
    waLicense: "GC or handyman (limited)",
    sourcingChannels: ["Facebook Handyman", "Nextdoor", "Home Depot Pro install"],
    hiringNotes: "Include ADA lever hardware install and fire-rated door if required by plan.",
  },
  {
    category: "Insulation & Moisture",
    trade: "Insulation contractor (batt + spray foam edge)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 45,
    hourlyRateHigh: 70,
    manHoursLow: 12,
    manHoursHigh: 24,
    projectCostLow: 900,
    projectCostHigh: 2200,
    crewTypical: "2 installers × 1–2 days",
    waLicense: "GC or specialty",
    sourcingChannels: ["Angi", "Thumbtack", "Energy Trust WA contractors"],
    hiringNotes: "Garage slab edge spray foam critical for moisture — coordinate before drywall.",
  },
  {
    category: "Drywall & Finishes",
    trade: "Drywall hanger/finisher (hang, tape, mud, texture)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 45,
    hourlyRateHigh: 75,
    manHoursLow: 32,
    manHoursHigh: 64,
    projectCostLow: 2200,
    projectCostHigh: 5500,
    crewTypical: "2–3 crew × 3–5 days",
    waLicense: "GC or specialty",
    sourcingChannels: ["Facebook Remodel", "Thumbtack", "Angi"],
    hiringNotes: "400 SF garage = ~45 sheets. Include fire taping at garage separation if required.",
  },
  {
    category: "Drywall & Finishes",
    trade: "Finish carpenter (trim, baseboard, casing)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 55,
    hourlyRateHigh: 90,
    manHoursLow: 16,
    manHoursHigh: 32,
    projectCostLow: 1200,
    projectCostHigh: 3200,
    crewTypical: "1–2 finish carpenters",
    waLicense: "GC or registered contractor",
    sourcingChannels: ["Facebook Carpenters", "Nextdoor", "Houzz"],
    hiringNotes: "Schedule after paint prep or before final paint depending on workflow.",
  },
  {
    category: "Drywall & Finishes",
    trade: "Painter (primer + 2 coats interior)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 40,
    hourlyRateHigh: 65,
    manHoursLow: 16,
    manHoursHigh: 32,
    projectCostLow: 900,
    projectCostHigh: 2400,
    crewTypical: "1–2 painters × 2–3 days",
    waLicense: "No license required (non-structural)",
    sourcingChannels: ["Thumbtack", "Facebook", "Nextdoor", "Angi"],
    hiringNotes: "Use low-VOC paint for AFH resident occupancy timeline.",
  },
  {
    category: "Drywall & Finishes",
    trade: "Flooring installer (LVP, commercial grade)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 45,
    hourlyRateHigh: 75,
    manHoursLow: 16,
    manHoursHigh: 28,
    projectCostLow: 1400,
    projectCostHigh: 3200,
    crewTypical: "2 installers × 2 days",
    waLicense: "GC or specialty",
    sourcingChannels: ["Home Depot Pro install", "Thumbtack", "Angi"],
    hiringNotes: "400 SF LVP ≈ 1–2 days. Confirm moisture readings on slab before install.",
  },
  {
    category: "Electrical & Fire Safety",
    trade: "Licensed electrician (rough + final, smoke/CO interconnect)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 95,
    hourlyRateHigh: 145,
    manHoursLow: 32,
    manHoursHigh: 56,
    projectCostLow: 3500,
    projectCostHigh: 8500,
    crewTypical: "1 journeyman + 1 apprentice × 4–7 days",
    waLicense: "WA 01 Electrical contractor license (L&I) — REQUIRED",
    sourcingChannels: ["IBEW Local 46", "Graybar referrals", "Angi", "BuildZoom"],
    hiringNotes: "AFH requires hardwired interconnected smoke/CO — no battery-only in new work.",
  },
  {
    category: "Electrical & Fire Safety",
    trade: "Low-voltage / fire alarm technician",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 85,
    hourlyRateHigh: 130,
    manHoursLow: 4,
    manHoursHigh: 12,
    projectCostLow: 400,
    projectCostHigh: 1800,
    crewTypical: "1 technician",
    waLicense: "Electrical or fire alarm specialty",
    sourcingChannels: ["GC referral", "Fire protection companies"],
    hiringNotes: "Only if jurisdiction or AFH license type requires enhanced alarm monitoring.",
  },
  {
    category: "Plumbing & Bath",
    trade: "Licensed plumber (rough + finish, ADA bath)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 95,
    hourlyRateHigh: 150,
    manHoursLow: 24,
    manHoursHigh: 48,
    projectCostLow: 2800,
    projectCostHigh: 7500,
    crewTypical: "1 plumber + helper × 3–6 days",
    waLicense: "WA 63 Plumbing contractor license — REQUIRED",
    sourcingChannels: ["UA Local 32", "Ferguson Pro referrals", "Angi", "BuildZoom"],
    hiringNotes: "Includes ADA toilet, grab bar blocking verification, anti-scald valve.",
  },
  {
    category: "HVAC",
    trade: "HVAC technician (mini-split install + balance)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 90,
    hourlyRateHigh: 140,
    manHoursLow: 12,
    manHoursHigh: 24,
    projectCostLow: 1800,
    projectCostHigh: 4500,
    crewTypical: "2 techs × 1–2 days",
    waLicense: "WA 06 HVAC/Refrigeration license — REQUIRED",
    sourcingChannels: ["Air Solutions Fife", "Angi", "Ferguson HVAC", "Facebook"],
    hiringNotes: "WSEC compliance for conditioned garage space — permit required.",
  },
  {
    category: "HVAC",
    trade: "Bathroom exhaust fan installer",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 75,
    hourlyRateHigh: 110,
    manHoursLow: 2,
    manHoursHigh: 4,
    projectCostLow: 250,
    projectCostHigh: 600,
    crewTypical: "1 electrician or HVAC tech",
    waLicense: "Electrical or HVAC license",
    sourcingChannels: ["GC bundled", "Thumbtack"],
    hiringNotes: "Often bundled with electrical rough — confirm duct termination to exterior.",
  },
  {
    category: "ADA & AFH Safety",
    trade: "Accessibility specialist (grab bars, blocking inspection)",
    contractorType: "Specialty Subcontractor",
    hourlyRateLow: 55,
    hourlyRateHigh: 90,
    manHoursLow: 4,
    manHoursHigh: 8,
    projectCostLow: 350,
    projectCostHigh: 900,
    crewTypical: "1 carpenter/installer",
    waLicense: "GC or handyman",
    sourcingChannels: ["Facebook", "Nextdoor", "CAPS-certified remodelers (Houzz)"],
    hiringNotes: "Install blocking in walls during framing; mount grab bars at DSHS/ADA heights before final.",
  },
  {
    category: "Site & Cleanup",
    trade: "Final clean / construction cleanup",
    contractorType: "Handyman (limited scope)",
    hourlyRateLow: 35,
    hourlyRateHigh: 55,
    manHoursLow: 8,
    manHoursHigh: 16,
    projectCostLow: 350,
    projectCostHigh: 900,
    crewTypical: "1–2 cleaners",
    waLicense: "No license required",
    sourcingChannels: ["Thumbtack", "Facebook", "Nextdoor"],
    hiringNotes: "Before DSHS home study — deep clean all resident areas.",
  },
  {
    category: "Site & Cleanup",
    trade: "Punch-list handyman (snags, caulk, hardware adjustments)",
    contractorType: "Handyman (limited scope)",
    hourlyRateLow: 45,
    hourlyRateHigh: 75,
    manHoursLow: 8,
    manHoursHigh: 16,
    projectCostLow: 400,
    projectCostHigh: 1200,
    crewTypical: "1 handyman",
    waLicense: "Handyman <$2,000 per job without GC license",
    sourcingChannels: ["Facebook Handyman groups", "Nextdoor", "Thumbtack"],
    hiringNotes: "Final week before inspection — keep scope under WA handyman limits or use GC.",
  },
];

export const TOP_GC_AND_REMODELERS: LaborProviderListing[] = [
  {
    rank: 1,
    name: "Heartwood Design Build",
    trade: "General Contractor — design-build",
    location: "Tacoma / Pierce County",
    contact: "253-272-3361",
    website: "https://www.heartwooddesignbuild.com",
    hourlyOrFee: "15–22% GC fee or T&M $95–$130/hr",
    notes: "Puyallup/Tacoma corridor; garage conversions and additions.",
  },
  {
    rank: 2,
    name: "Model Remodel",
    trade: "General Contractor — design-build",
    location: "Seattle / South King County",
    contact: "206-427-4900",
    website: "https://www.modelremodel.com",
    hourlyOrFee: "GC fee 18–25% of hard costs",
    notes: "Serves Kent/Auburn; ADU and major remodel portfolio.",
  },
  {
    rank: 3,
    name: "Pro Complete Construction",
    trade: "General Contractor — ADU specialist",
    location: "Seattle / South King County",
    contact: "See website",
    website: "https://procompleteconstruction.com",
    hourlyOrFee: "Fixed bid $90K–$180K garage conversion",
    notes: "Garage-to-ADU focus; honest site assessment before quote.",
  },
  {
    rank: 4,
    name: "Seattle ADU Inc",
    trade: "General Contractor — ADU/garage conversion",
    location: "Seattle / Puget Sound",
    contact: "See website",
    website: "https://seattle-adu.com",
    hourlyOrFee: "$85–$165/hr small jobs; $85K–$200K conversions",
    notes: "Permit-heavy Seattle projects; good benchmark pricing data.",
  },
  {
    rank: 5,
    name: "CRD Design Build",
    trade: "General Contractor",
    location: "Puget Sound",
    contact: "See website",
    website: "https://www.crddesignbuild.com",
    hourlyOrFee: "Design-build lump sum",
    notes: "Full-service remodel and conversion.",
  },
  {
    rank: 6,
    name: "Venture Builders",
    trade: "General Contractor — residential",
    location: "King County",
    contact: "See website",
    website: "https://www.venturebuilders.com",
    hourlyOrFee: "GC 15–20% or fixed",
    notes: "Custom residential and conversion work.",
  },
  {
    rank: 7,
    name: "Search via BuildZoom / L&I (example slot)",
    trade: "General Contractor",
    location: "Kent / Auburn / Tumwater / Puyallup",
    contact: "https://secure.lni.wa.gov/verify",
    website: "https://www.buildzoom.com",
    hourlyOrFee: "$85–$165/hr",
    notes: "Search permit history for garage/ADU filers in your city — not a specific company endorsement.",
  },
  {
    rank: 8,
    name: "Pacific Crest Construction",
    trade: "General Contractor",
    location: "Western WA",
    contact: "Search Houzz Pro",
    website: "https://www.houzz.com",
    hourlyOrFee: "Bid-based",
    notes: "Houzz portfolio search: 'garage conversion' + your city.",
  },
  {
    rank: 9,
    name: "Local L&I-verified GC (your city)",
    trade: "General Contractor",
    location: "Kent / Auburn / Tumwater / Puyallup",
    contact: "https://secure.lni.wa.gov/verify",
    website: "https://secure.lni.wa.gov/verify",
    hourlyOrFee: "$85–$165/hr",
    notes: "Pull 3 bids from L&I-active GCs with recent permits in your jurisdiction.",
  },
  {
    rank: 10,
    name: "Handyman Network (limited scope only)",
    trade: "Handyman / small repairs",
    location: "Puget Sound",
    contact: "Thumbtack / Facebook / Nextdoor",
    website: "https://www.thumbtack.com",
    hourlyOrFee: "$45–$75/hr",
    notes: "NOT for licensed trades — punch list, caulk, minor trim only. Verify <$2K scope limits.",
  },
];

export const FACEBOOK_AND_COMMUNITY_GROUPS = [
  { name: "Seattle Homeowners / Remodel", platform: "Facebook", search: "Seattle home remodel contractor recommendation", use: "GC referrals + red flags" },
  { name: "Tacoma & Pierce County Home Improvement", platform: "Facebook", search: "Pierce County contractor", use: "Puyallup/Tacoma subs" },
  { name: "PNW ADU & Backyard Cottage Builders", platform: "Facebook", search: "ADU builder Washington", use: "Garage conversion specialists" },
  { name: "Kent WA Community / Buy Sell Trade", platform: "Facebook", search: "Kent WA contractor", use: "Local Kent handyman and GC leads" },
  { name: "Auburn WA Community", platform: "Facebook", search: "Auburn contractor remodel", use: "Auburn-specific referrals" },
  { name: "Washington State Carpenters & Trades", platform: "Facebook", search: "Seattle carpenter framing", use: "Framing/finish carpenters" },
  { name: "Seattle Handyman & Home Services", platform: "Facebook", search: "handyman Seattle", use: "Small-scope punch list" },
  { name: "Olympia / Tumwater Homeowners", platform: "Facebook", search: "Thurston County contractor", use: "Tumwater/Olympia market" },
  { name: "Nextdoor — Kent, Auburn, Puyallup, Tumwater", platform: "Nextdoor", search: "garage conversion", use: "Neighbor-verified local pros" },
  { name: "Reddit r/Seattle / r/Tacoma", platform: "Reddit", search: "contractor recommendation ADU", use: "Unfiltered reviews (verify independently)" },
];

export function calcLaborTotals(options?: { excludeProjectLeadership?: boolean }): {
  byCategory: { category: string; manHoursLow: number; manHoursHigh: number; projectCostLow: number; projectCostHigh: number }[];
  totalManHoursLow: number;
  totalManHoursHigh: number;
  totalLaborCostLow: number;
  totalLaborCostHigh: number;
  blendedHourlyLow: number;
  blendedHourlyHigh: number;
} {
  const rows = options?.excludeProjectLeadership
    ? LABOR_TRADES.filter((r) => r.category !== "Project Leadership")
    : LABOR_TRADES;

  const categoryMap = new Map<string, { manHoursLow: number; manHoursHigh: number; projectCostLow: number; projectCostHigh: number }>();

  for (const row of rows) {
    const existing = categoryMap.get(row.category) ?? { manHoursLow: 0, manHoursHigh: 0, projectCostLow: 0, projectCostHigh: 0 };
    categoryMap.set(row.category, {
      manHoursLow: existing.manHoursLow + row.manHoursLow,
      manHoursHigh: existing.manHoursHigh + row.manHoursHigh,
      projectCostLow: existing.projectCostLow + row.projectCostLow,
      projectCostHigh: existing.projectCostHigh + row.projectCostHigh,
    });
  }

  const byCategory = Array.from(categoryMap.entries()).map(([category, t]) => ({
    category,
    ...t,
  }));

  const totalManHoursLow = byCategory.reduce((s, c) => s + c.manHoursLow, 0);
  const totalManHoursHigh = byCategory.reduce((s, c) => s + c.manHoursHigh, 0);
  const totalLaborCostLow = byCategory.reduce((s, c) => s + c.projectCostLow, 0);
  const totalLaborCostHigh = byCategory.reduce((s, c) => s + c.projectCostHigh, 0);

  return {
    byCategory,
    totalManHoursLow,
    totalManHoursHigh,
    totalLaborCostLow,
    totalLaborCostHigh,
    blendedHourlyLow: totalManHoursHigh > 0 ? Math.round(totalLaborCostLow / totalManHoursHigh) : 0,
    blendedHourlyHigh: totalManHoursLow > 0 ? Math.round(totalLaborCostHigh / totalManHoursLow) : 0,
  };
}

/** Subcontractors only — excludes GC/PM rows to avoid double-counting with turnkey bids */
export function calcLaborSubsOnly() {
  return calcLaborTotals({ excludeProjectLeadership: true });
}

/** GC oversight only */
export function calcLaborGCOnly() {
  const rows = LABOR_TRADES.filter((r) => r.category === "Project Leadership");
  return {
    totalLaborCostLow: rows.reduce((s, r) => s + r.projectCostLow, 0),
    totalLaborCostHigh: rows.reduce((s, r) => s + r.projectCostHigh, 0),
    manHoursLow: rows.reduce((s, r) => s + r.manHoursLow, 0),
    manHoursHigh: rows.reduce((s, r) => s + r.manHoursHigh, 0),
  };
}
