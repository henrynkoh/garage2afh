export type VendorListing = {
  rank: number;
  name: string;
  location: string;
  specialty: string;
  contact: string;
  website: string;
  notes: string;
};

export type MaterialLineItem = {
  category: string;
  item: string;
  unit: string;
  qtyTypical: number;
  unitPriceLow: number;
  unitPriceHigh: number;
  primarySources: string[];
};

export type MaterialCategoryTotal = {
  category: string;
  subtotalLow: number;
  subtotalHigh: number;
};

export const SYSTEM3_MARKET_SURVEY = {
  title: "Market Survey — AFH & ADU Conversion Design Professionals",
  summary: [
    "Washington has a growing ADU and garage-conversion market, but few architects market exclusively to Adult Family Homes. Most AFH operators use residential architects, design-build firms, or drafters experienced in egress conversions, DSHS space minimums, and WABO-aligned plan sets.",
    "Survey method: Search AIA Washington chapter directory, Google Maps (Kent, Auburn, Tumwater, Puyallup, Seattle), Houzz/BuildZoom reviews, and city permit records for repeat filers on ADU/garage conversion projects. Request 3 quotes minimum; verify DSHS familiarity and local jurisdiction experience.",
    "Typical design fees for garage-to-bedroom AFH plan sets in Puget Sound: $2,500 – $8,500 (drafting) to $8,000 – $25,000 (full architect of record with engineer coordination).",
  ],
  selectionCriteria: [
    "Prior garage conversion or ADU permits in your exact city",
    "Understanding of DSHS bedroom size, egress, and bathroom ratio rules",
    "Ability to coordinate structural engineer stamp when removing garage door wall",
    "Energy code (WSEC) compliance for conditioned garage space",
    "Responsiveness to plan-check corrections within 48 hours",
  ],
};

export const TOP_10_ARCHITECTS: VendorListing[] = [
  {
    rank: 1,
    name: "Best Practice Architecture",
    location: "Seattle, WA (serves King/Pierce County)",
    specialty: "ADU & backyard cottage design; DADU permits",
    contact: "206-420-0170",
    website: "https://www.bestpracticesarchitecture.com",
    notes: "Strong ADU portfolio; familiar with Seattle/King County code paths — confirm AFH/DSHS layout experience.",
  },
  {
    rank: 2,
    name: "SHED Architecture & Design",
    location: "Seattle, WA",
    specialty: "Residential remodels, DADUs, garage conversions",
    contact: "206-682-5733",
    website: "https://www.shedbuilt.com",
    notes: "Design-build integration; good for complex structural garage openings.",
  },
  {
    rank: 3,
    name: "CAST Architecture",
    location: "Seattle, WA",
    specialty: "Accessible residential design, aging-in-place layouts",
    contact: "206-325-2567",
    website: "https://www.castarchitecture.com",
    notes: "Accessibility focus aligns with AFH grab-bar, door width, and bathroom requirements.",
  },
  {
    rank: 4,
    name: "Copeland Architecture",
    location: "Seattle, WA",
    specialty: "Custom residential & remodel architecture",
    contact: "206-329-0572",
    website: "https://www.copelandarchitecture.com",
    notes: "Full-service architect; request egress window and AFH bedroom dimension sheets.",
  },
  {
    rank: 5,
    name: "Lane Williams Architects",
    location: "Seattle, WA",
    specialty: "Residential architecture, additions, conversions",
    contact: "206-784-3557",
    website: "https://www.lanewilliams.com",
    notes: "Established residential firm; suitable for SFR garage-to-bedroom conversions.",
  },
  {
    rank: 6,
    name: "Motionspace Architecture + Design",
    location: "Seattle, WA",
    specialty: "Remodels, basement & garage conversions",
    contact: "206-682-1544",
    website: "https://www.motionspace.com",
    notes: "Explicit garage/basement conversion experience — verify Pierce/Thurston County filings if outside Seattle.",
  },
  {
    rank: 7,
    name: "Model Remodel (Design-Build)",
    location: "Seattle, WA — serves Eastside & South Sound",
    specialty: "Design-build ADU and major remodels",
    contact: "206-427-4900",
    website: "https://www.modelremodel.com",
    notes: "Single contract for design + build; useful for investors wanting one accountable party.",
  },
  {
    rank: 8,
    name: "Heartwood Design Build",
    location: "Tacoma / Pierce County, WA",
    specialty: "Design-build, residential additions, conversions",
    contact: "253-272-3361",
    website: "https://www.heartwooddesignbuild.com",
    notes: "Puyallup/Tacoma proximity; strong for Pierce County permit familiarity.",
  },
  {
    rank: 9,
    name: "Artisans Group",
    location: "Olympia / Tumwater, WA",
    specialty: "Sustainable residential design, ADUs",
    contact: "360-943-0750",
    website: "https://www.artisansgroup.com",
    notes: "Thurston County focus; good for Tumwater/Olympia AFH garage conversions.",
  },
  {
    rank: 10,
    name: "The Design Partnership (TDP Architecture)",
    location: "Kent / South King County, WA",
    specialty: "Commercial & residential; healthcare-adjacent facilities",
    contact: "253-859-3434",
    website: "https://www.tdparchitecture.com",
    notes: "Kent-based; inquire about AFH-compliant group-home and residential care layouts.",
  },
];

export const TOP_10_LOCAL_DISTRIBUTORS: VendorListing[] = [
  {
    rank: 1,
    name: "Dunn Lumber",
    location: "Seattle, Bellevue, Shoreline, Renton + 10 WA locations",
    specialty: "Framing lumber, trim, doors, windows, finish materials",
    contact: "206-762-9100 (Shoreline HQ)",
    website: "https://www.dunnlumber.com",
    notes: "Top contractor choice in Puget Sound; Pro account for volume pricing.",
  },
  {
    rank: 2,
    name: "Parr Lumber",
    location: "Kent, Auburn, Tacoma, Puyallup, Olympia",
    specialty: "Framing, engineered lumber, decking, windows",
    contact: "253-859-4488 (Kent branch)",
    website: "https://www.parrlumber.com",
    notes: "Kent/Auburn branches ideal for Garage2AFH corridor projects.",
  },
  {
    rank: 3,
    name: "Builders Supply Co.",
    location: "Everett, WA — delivers Puget Sound",
    specialty: "Lumber, trusses, doors, millwork",
    contact: "425-259-6131",
    website: "https://www.builderssupplyco.com",
    notes: "Full-service lumber yard; will-call and delivery to job site.",
  },
  {
    rank: 4,
    name: "Pacific Building Centers",
    location: "Multiple WA locations",
    specialty: "Lumber, plywood, insulation, roofing",
    contact: "See website for branch",
    website: "https://www.pacificbuildingcenters.com",
    notes: "Competitive lumber pricing for framing packages.",
  },
  {
    rank: 5,
    name: "Ferguson Bath, Kitchen & Lighting Gallery",
    location: "Seattle, Bellevue, Tacoma",
    specialty: "Plumbing fixtures, toilets, grab bars, faucets",
    contact: "206-762-1300 (Seattle)",
    website: "https://www.ferguson.com",
    notes: "Primary source for ADA-compliant bath packages and commercial-grade fixtures.",
  },
  {
    rank: 6,
    name: "Home Depot Pro (Pro Desk)",
    location: "Kent, Auburn, Puyallup, Tumwater + all major cities",
    specialty: "General building materials, electrical, drywall, LVP flooring",
    contact: "Pro Desk: 800-466-3337",
    website: "https://www.homedepot.com/pro",
    notes: "Volume pricing; same-day pickup on common SKUs.",
  },
  {
    rank: 7,
    name: "Lowe's Pro Services",
    location: "Federal Way, Lacey, Puyallup, Tukwila",
    specialty: "Lumber, tools, appliances, mini-split units (select stores)",
    contact: "877-465-6937 (Pro Services)",
    website: "https://www.lowes.com/l/pro",
    notes: "Alternative to Home Depot; compare unit prices on LVP and drywall.",
  },
  {
    rank: 8,
    name: "Beacon Plumbing Supply",
    location: "Seattle / Puget Sound",
    specialty: "Plumbing pipe, fittings, water heaters",
    contact: "206-720-2046",
    website: "https://www.beaconplumbingsupply.com",
    notes: "Trade-only pricing; licensed plumber account recommended.",
  },
  {
    rank: 9,
    name: "Graybar Electric",
    location: "Seattle, Kent, Tacoma branches",
    specialty: "Electrical wire, panels, smoke/CO detectors, conduit",
    contact: "800-472-9227",
    website: "https://www.graybar.com",
    notes: "Code-compliant smoke/CO hardwire packages for AFH inspections.",
  },
  {
    rank: 10,
    name: "Air Solutions (HVAC distributor)",
    location: "Fife, WA — serves South Sound",
    specialty: "Mini-split heat pumps, ductless HVAC, ventilation",
    contact: "253-922-9393",
    website: "https://www.airsolutionsinc.com",
    notes: "Source Mitsubishi/Daikin units for garage bedroom heating per WSEC.",
  },
];

export const TOP_5_NATIONWIDE_DISTRIBUTORS: VendorListing[] = [
  {
    rank: 1,
    name: "HD Supply (Home Depot subsidiary)",
    location: "National — WA distribution centers",
    specialty: "Multi-family, renovation, facilities maintenance supplies",
    contact: "877-694-4937",
    website: "https://www.hdsupply.com",
    notes: "Bulk pricing on fixtures, hardware, and repeat SKUs across portfolio projects.",
  },
  {
    rank: 2,
    name: "Ferguson Enterprises",
    location: "National — 1,700+ branches",
    specialty: "Plumbing, HVAC, waterworks, commercial fixtures",
    contact: "888-334-4567",
    website: "https://www.ferguson.com",
    notes: "Nationwide account; single spec for grab bars, toilets, and faucets across properties.",
  },
  {
    rank: 3,
    name: "Builders FirstSource",
    location: "National — lumber & building materials",
    specialty: "Framing packages, trusses, windows, doors",
    contact: "877-685-4583",
    website: "https://www.bldr.com",
    notes: "Component packages reduce on-site waste for garage conversions.",
  },
  {
    rank: 4,
    name: "84 Lumber",
    location: "National — e-commerce + select yards",
    specialty: "Lumber, doors, windows, engineered wood",
    contact: "800-444-8444",
    website: "https://www.84lumber.com",
    notes: "Door and window packages shipped to Puget Sound job sites.",
  },
  {
    rank: 5,
    name: "US LBM (Unified wholesale network)",
    location: "National — includes local brands",
    specialty: "Lumber, specialty building products",
    contact: "See local brand website",
    website: "https://www.uslbm.com",
    notes: "Parent network for regional yards; negotiate portfolio pricing for 3+ projects.",
  },
];

export const CONVERSION_MATERIALS: MaterialLineItem[] = [
  // FRAMING & STRUCTURAL
  { category: "Framing & Structural", item: "2x4 SPF Studs (#2 grade, 8ft)", unit: "each", qtyTypical: 80, unitPriceLow: 4.5, unitPriceHigh: 7.25, primarySources: ["Dunn Lumber", "Parr Lumber (Kent)"] },
  { category: "Framing & Structural", item: "2x6 Plate & Header Lumber", unit: "LF", qtyTypical: 120, unitPriceLow: 0.85, unitPriceHigh: 1.45, primarySources: ["Dunn Lumber", "Builders Supply Co."] },
  { category: "Framing & Structural", item: "½\" CDX Plywood (subfloor overlay)", unit: "sheet", qtyTypical: 12, unitPriceLow: 38, unitPriceHigh: 55, primarySources: ["Parr Lumber", "Home Depot Pro"] },
  { category: "Framing & Structural", item: "Simpson Strong-Tie connectors (assorted)", unit: "lot", qtyTypical: 1, unitPriceLow: 180, unitPriceHigh: 350, primarySources: ["Dunn Lumber", "Home Depot Pro"] },
  { category: "Framing & Structural", item: "Garage door infill framing kit (2x6 + sheathing)", unit: "opening", qtyTypical: 1, unitPriceLow: 450, unitPriceHigh: 900, primarySources: ["Parr Lumber", "Builders FirstSource"] },
  // EGRESS & WINDOWS
  { category: "Egress & Windows", item: "Egress casement window (24x48 min net opening)", unit: "each", qtyTypical: 2, unitPriceLow: 425, unitPriceHigh: 850, primarySources: ["Dunn Lumber", "Parr Lumber", "84 Lumber"] },
  { category: "Egress & Windows", item: "Egress window well (composite)", unit: "each", qtyTypical: 2, unitPriceLow: 180, unitPriceHigh: 380, primarySources: ["Home Depot Pro", "Lowe's Pro"] },
  { category: "Egress & Windows", item: "Exterior entry door (36\" pre-hung, insulated)", unit: "each", qtyTypical: 1, unitPriceLow: 320, unitPriceHigh: 650, primarySources: ["Dunn Lumber", "Home Depot Pro"] },
  { category: "Egress & Windows", item: "Interior solid-core bedroom door (32\" or 36\")", unit: "each", qtyTypical: 2, unitPriceLow: 145, unitPriceHigh: 280, primarySources: ["Dunn Lumber", "Parr Lumber"] },
  // INSULATION & MOISTURE
  { category: "Insulation & Moisture", item: "R-21 fiberglass batt (15\" cavity)", unit: "bag", qtyTypical: 6, unitPriceLow: 62, unitPriceHigh: 88, primarySources: ["Home Depot Pro", "Lowe's Pro"] },
  { category: "Insulation & Moisture", item: "R-30 ceiling batt insulation", unit: "bag", qtyTypical: 4, unitPriceLow: 68, unitPriceHigh: 95, primarySources: ["Home Depot Pro", "Parr Lumber"] },
  { category: "Insulation & Moisture", item: "6 mil poly vapor barrier", unit: "roll", qtyTypical: 2, unitPriceLow: 28, unitPriceHigh: 45, primarySources: ["Home Depot Pro", "Dunn Lumber"] },
  { category: "Insulation & Moisture", item: "Closed-cell spray foam (garage slab edge)", unit: "board ft", qtyTypical: 40, unitPriceLow: 1.25, unitPriceHigh: 2.5, primarySources: ["Local insulator sub", "HD Supply"] },
  { category: "Insulation & Moisture", item: "Exterior house wrap (Tyvek)", unit: "roll", qtyTypical: 1, unitPriceLow: 165, unitPriceHigh: 220, primarySources: ["Dunn Lumber", "Builders Supply Co."] },
  // DRYWALL & FINISHES
  { category: "Drywall & Finishes", item: "½\" drywall sheets (4x8)", unit: "sheet", qtyTypical: 45, unitPriceLow: 14, unitPriceHigh: 18, primarySources: ["Home Depot Pro", "Parr Lumber"] },
  { category: "Drywall & Finishes", item: "Joint compound & tape (complete room kit)", unit: "kit", qtyTypical: 1, unitPriceLow: 85, unitPriceHigh: 140, primarySources: ["Home Depot Pro", "Lowe's Pro"] },
  { category: "Drywall & Finishes", item: "Interior latex paint (eggshell, 2 coats)", unit: "gallon", qtyTypical: 8, unitPriceLow: 32, unitPriceHigh: 55, primarySources: ["Dunn Lumber", "Home Depot Pro"] },
  { category: "Drywall & Finishes", item: "Baseboard & casing trim (LF)", unit: "LF", qtyTypical: 180, unitPriceLow: 1.1, unitPriceHigh: 2.4, primarySources: ["Dunn Lumber", "Parr Lumber"] },
  { category: "Drywall & Finishes", item: "LVP flooring (commercial grade, w/ pad)", unit: "SF", qtyTypical: 400, unitPriceLow: 2.25, unitPriceHigh: 4.5, primarySources: ["Home Depot Pro", "Lowe's Pro", "Ferguson"] },
  // ELECTRICAL & FIRE SAFETY
  { category: "Electrical & Fire Safety", item: "12/2 NM-B wire (romex)", unit: "ft", qtyTypical: 500, unitPriceLow: 0.55, unitPriceHigh: 0.85, primarySources: ["Graybar Electric", "Home Depot Pro"] },
  { category: "Electrical & Fire Safety", item: "Arc-fault + tamper-resistant outlets", unit: "each", qtyTypical: 14, unitPriceLow: 4.5, unitPriceHigh: 8.5, primarySources: ["Graybar Electric", "Home Depot Pro"] },
  { category: "Electrical & Fire Safety", item: "LED recessed cans (6\")", unit: "each", qtyTypical: 8, unitPriceLow: 18, unitPriceHigh: 35, primarySources: ["Graybar Electric", "Home Depot Pro"] },
  { category: "Electrical & Fire Safety", item: "Hardwired interconnected smoke/CO combo", unit: "each", qtyTypical: 4, unitPriceLow: 42, unitPriceHigh: 68, primarySources: ["Graybar Electric", "HD Supply"] },
  { category: "Electrical & Fire Safety", item: "Subpanel or circuit add (200A service)", unit: "each", qtyTypical: 1, unitPriceLow: 350, unitPriceHigh: 650, primarySources: ["Graybar Electric"] },
  { category: "Electrical & Fire Safety", item: "Emergency egress lighting (if required)", unit: "each", qtyTypical: 2, unitPriceLow: 35, unitPriceHigh: 75, primarySources: ["Graybar Electric", "HD Supply"] },
  // PLUMBING & BATH (adjacent or en-suite)
  { category: "Plumbing & Bath", item: "Toilet (ADA height, elongated)", unit: "each", qtyTypical: 1, unitPriceLow: 185, unitPriceHigh: 380, primarySources: ["Ferguson Bath Kitchen", "Home Depot Pro"] },
  { category: "Plumbing & Bath", item: "Vanity + sink (36\" accessible)", unit: "each", qtyTypical: 1, unitPriceLow: 320, unitPriceHigh: 650, primarySources: ["Ferguson", "Lowe's Pro"] },
  { category: "Plumbing & Bath", item: "Walk-in shower base + surround (60\")", unit: "each", qtyTypical: 1, unitPriceLow: 650, unitPriceHigh: 1200, primarySources: ["Ferguson", "Home Depot Pro"] },
  { category: "Plumbing & Bath", item: "Grab bars (SS, 1.5\" dia, assorted)", unit: "each", qtyTypical: 4, unitPriceLow: 28, unitPriceHigh: 55, primarySources: ["Ferguson", "HD Supply"] },
  { category: "Plumbing & Bath", item: "PEX pipe + fittings (½\" & ¾\")", unit: "lot", qtyTypical: 1, unitPriceLow: 220, unitPriceHigh: 450, primarySources: ["Beacon Plumbing Supply", "Ferguson"] },
  { category: "Plumbing & Bath", item: "Tankless or standard water heater (if upsizing)", unit: "each", qtyTypical: 1, unitPriceLow: 650, unitPriceHigh: 1400, primarySources: ["Ferguson", "Beacon Plumbing Supply"] },
  // HVAC
  { category: "HVAC", item: "Mini-split heat pump (12–18k BTU, single zone)", unit: "each", qtyTypical: 1, unitPriceLow: 1800, unitPriceHigh: 3200, primarySources: ["Air Solutions (Fife)", "Ferguson HVAC"] },
  { category: "HVAC", item: "Line set, condensate drain, wall sleeve kit", unit: "kit", qtyTypical: 1, unitPriceLow: 280, unitPriceHigh: 480, primarySources: ["Air Solutions", "Graybar"] },
  { category: "HVAC", item: "Bathroom exhaust fan (quiet, 80+ CFM)", unit: "each", qtyTypical: 1, unitPriceLow: 85, unitPriceHigh: 165, primarySources: ["Home Depot Pro", "Ferguson"] },
  // ADA & AFH-SPECIFIC
  { category: "ADA & AFH Safety", item: "Lever-handle door hardware (interior/exterior)", unit: "each", qtyTypical: 4, unitPriceLow: 35, unitPriceHigh: 85, primarySources: ["Dunn Lumber", "Home Depot Pro"] },
  { category: "ADA & AFH Safety", item: "Fire extinguisher (ABC, 5-lb, tagged)", unit: "each", qtyTypical: 2, unitPriceLow: 45, unitPriceHigh: 75, primarySources: ["HD Supply", "Home Depot Pro"] },
  { category: "ADA & AFH Safety", item: "Emergency exit signage & pathway lighting", unit: "lot", qtyTypical: 1, unitPriceLow: 120, unitPriceHigh: 280, primarySources: ["Graybar", "HD Supply"] },
  { category: "ADA & AFH Safety", item: "Anti-scald mixing valve (tub/shower)", unit: "each", qtyTypical: 1, unitPriceLow: 65, unitPriceHigh: 120, primarySources: ["Ferguson", "Beacon Plumbing Supply"] },
  { category: "ADA & AFH Safety", item: "Soundproofing batts / resilient channel", unit: "lot", qtyTypical: 1, unitPriceLow: 350, unitPriceHigh: 750, primarySources: ["Home Depot Pro", "Dunn Lumber"] },
  // SITE & CLEANUP
  { category: "Site & Cleanup", item: "Dumpster rental (20 yd, 2 weeks)", unit: "each", qtyTypical: 1, unitPriceLow: 450, unitPriceHigh: 750, primarySources: ["Waste Management", "Local hauler"] },
  { category: "Site & Cleanup", item: "Temp dust barrier & floor protection", unit: "lot", qtyTypical: 1, unitPriceLow: 85, unitPriceHigh: 180, primarySources: ["Home Depot Pro", "HD Supply"] },
];

export function calcMaterialTotals(): {
  byCategory: MaterialCategoryTotal[];
  materialsSubtotalLow: number;
  materialsSubtotalHigh: number;
  laborEstimateLow: number;
  laborEstimateHigh: number;
  permitFeesLow: number;
  permitFeesHigh: number;
  grandTotalLow: number;
  grandTotalHigh: number;
  /** Owner-managed: materials + detailed labor + permits (excludes design, tax, GC markup) */
  ownerManagedLow: number;
  ownerManagedHigh: number;
} {
  const categoryMap = new Map<string, { low: number; high: number }>();

  for (const item of CONVERSION_MATERIALS) {
    const low = item.qtyTypical * item.unitPriceLow;
    const high = item.qtyTypical * item.unitPriceHigh;
    const existing = categoryMap.get(item.category) ?? { low: 0, high: 0 };
    categoryMap.set(item.category, {
      low: existing.low + low,
      high: existing.high + high,
    });
  }

  const byCategory: MaterialCategoryTotal[] = Array.from(categoryMap.entries()).map(
    ([category, totals]) => ({
      category,
      subtotalLow: Math.round(totals.low),
      subtotalHigh: Math.round(totals.high),
    })
  );

  const materialsSubtotalLow = byCategory.reduce((s, c) => s + c.subtotalLow, 0);
  const materialsSubtotalHigh = byCategory.reduce((s, c) => s + c.subtotalHigh, 0);

  // Synced with calcLaborSubsOnly() — excludes GC rows to avoid double-count — verified 2026-07-02
  const laborEstimateLow = 23350;
  const laborEstimateHigh = 61900;
  const permitFeesLow = 1200;
  const permitFeesHigh = 4500;

  const ownerManagedLow = materialsSubtotalLow + laborEstimateLow + permitFeesLow;
  const ownerManagedHigh = materialsSubtotalHigh + laborEstimateHigh + permitFeesHigh;

  return {
    byCategory,
    materialsSubtotalLow,
    materialsSubtotalHigh,
    laborEstimateLow,
    laborEstimateHigh,
    permitFeesLow,
    permitFeesHigh,
    // Legacy label: owner-managed direct costs (not turnkey market bid)
    grandTotalLow: ownerManagedLow,
    grandTotalHigh: ownerManagedHigh,
    ownerManagedLow,
    ownerManagedHigh,
  };
}

export const SYSTEM3_BUILD_PHASES = [
  {
    phase: "Phase 1 — Demo & Framing (Days 1–5)",
    tasks: [
      "Remove garage door, tracks, and opener; cap electrical",
      "Demo interior garage finishes; inspect slab for moisture",
      "Frame new bedroom walls, headers, and egress openings",
      "Install garage door infill wall per engineered detail",
    ],
  },
  {
    phase: "Phase 2 — Rough MEP (Days 6–14)",
    tasks: [
      "Rough electrical: homerun smoke/CO, AFCI outlets, lighting circuits",
      "Rough plumbing: bath supply/drain if adding or modifying bath",
      "HVAC mini-split line set and interior head placement",
      "Insulation, vapor barrier, and air sealing before drywall",
    ],
  },
  {
    phase: "Phase 3 — Finishes & AFH Compliance (Days 15–30)",
    tasks: [
      "Drywall, paint, LVP flooring, trim, and door hardware",
      "Install egress windows; verify net clear opening dimensions",
      "Mount grab bars (blocking confirmed), ADA toilet, accessible vanity",
      "Final inspections: building, electrical, plumbing, mechanical",
    ],
  },
];
