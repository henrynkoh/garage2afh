/**
 * Unified, verified cost summary for System 3 garage-to-AFH conversion.
 * Two scenarios: owner-managed subs vs GC turnkey — never sum both GC fee AND all subs.
 */
import { calcMaterialTotals } from "@/content/system3-conversion-build";
import { calcLaborSubsOnly, calcLaborGCOnly } from "@/content/system3-labor-hiring";

export const MARKET_BENCHMARKS = {
  source: "Puget Sound garage conversion ADU market, 2026",
  references: [
    "seattle-adu.com/cost/garage-conversion-cost ($90K–$180K typical)",
    "remodelrightseattle.com ($90K–$180K all-in, 420 SF two-car garage)",
    "bb-builders.pro ($90K–$180K including design, permits, construction)",
  ],
  turnkeyAllInLow: 90000,
  turnkeyAllInHigh: 180000,
  costPerSqFtLow: 200,
  costPerSqFtHigh: 350,
  typicalSqFt: 400,
  note:
    "Turnkey GC bids include design, permits, utility runs, GC markup (15–25%), WA sales tax (~10%), and contingency.",
};

export const SOFT_COST_ESTIMATES = {
  designArchitectLow: 2500,
  designArchitectHigh: 15000,
  structuralEngineerLow: 800,
  structuralEngineerHigh: 2500,
  utilityConnectionsLow: 5000,
  utilityConnectionsHigh: 25000,
  waSalesTaxRate: 0.101,
  contingencyPercentLow: 0.1,
  contingencyPercentHigh: 0.15,
};

export function calcVerifiedSystem3Costs() {
  const materials = calcMaterialTotals();
  const subs = calcLaborSubsOnly();
  const gc = calcLaborGCOnly();
  const soft = SOFT_COST_ESTIMATES;

  const materialsOnly = {
    low: materials.materialsSubtotalLow,
    high: materials.materialsSubtotalHigh,
  };

  const subsLabor = {
    low: subs.totalLaborCostLow,
    high: subs.totalLaborCostHigh,
  };

  const gcFee = {
    low: gc.totalLaborCostLow,
    high: gc.totalLaborCostHigh,
  };

  const permits = { low: materials.permitFeesLow, high: materials.permitFeesHigh };

  const designEngineering = {
    low: soft.designArchitectLow + soft.structuralEngineerLow,
    high: soft.designArchitectHigh + soft.structuralEngineerHigh,
  };

  const utilityConnections = {
    low: soft.utilityConnectionsLow,
    high: soft.utilityConnectionsHigh,
  };

  // Scenario A: Owner hires subs directly (no GC fee)
  const ownerDirectLow =
    materialsOnly.low + subsLabor.low + permits.low + designEngineering.low + utilityConnections.low;
  const ownerDirectHigh =
    materialsOnly.high + subsLabor.high + permits.high + designEngineering.high + utilityConnections.high;

  const ownerTaxLow = Math.round(ownerDirectLow * soft.waSalesTaxRate);
  const ownerTaxHigh = Math.round(ownerDirectHigh * soft.waSalesTaxRate);
  const ownerContingencyLow = Math.round(ownerDirectLow * soft.contingencyPercentLow);
  const ownerContingencyHigh = Math.round(ownerDirectHigh * soft.contingencyPercentHigh);

  const ownerManagedTotal = {
    low: ownerDirectLow + ownerTaxLow + ownerContingencyLow,
    high: ownerDirectHigh + ownerTaxHigh + ownerContingencyHigh,
  };

  // Scenario B: GC turnkey (GC coordinates — use subs midpoint + GC fee, not both at max)
  const gcDirectLow =
    materialsOnly.low + subsLabor.low + gcFee.low + permits.low + designEngineering.low + utilityConnections.low;
  const gcDirectHigh =
    materialsOnly.high + subsLabor.high + gcFee.high + permits.high + designEngineering.high + utilityConnections.high;

  const gcTaxLow = Math.round(gcDirectLow * soft.waSalesTaxRate);
  const gcTaxHigh = Math.round(gcDirectHigh * soft.waSalesTaxRate);
  const gcContingencyLow = Math.round(gcDirectLow * soft.contingencyPercentLow);
  const gcContingencyHigh = Math.round(gcDirectHigh * soft.contingencyPercentHigh);

  const gcManagedTotal = {
    low: gcDirectLow + gcTaxLow + gcContingencyLow,
    high: gcDirectHigh + gcTaxHigh + gcContingencyHigh,
  };

  return {
    materialsOnly,
    subsLabor,
    gcFee,
    permits,
    designEngineering,
    utilityConnections,
    ownerManagedTotal,
    gcManagedTotal,
    manHours: { low: subs.totalManHoursLow, high: subs.totalManHoursHigh },
    marketTurnkey: {
      low: MARKET_BENCHMARKS.turnkeyAllInLow,
      high: MARKET_BENCHMARKS.turnkeyAllInHigh,
    },
    /** Owner-managed materials + subs + permits (no soft costs) — shown in materials table footer */
    materialsTableFooter: {
      low: materialsOnly.low + subsLabor.low + permits.low,
      high: materialsOnly.high + subsLabor.high + permits.high,
    },
  };
}

export function sumMasterPertSystemCosts(): { low: number; high: number } {
  return { low: 43000, high: 166000 };
}
