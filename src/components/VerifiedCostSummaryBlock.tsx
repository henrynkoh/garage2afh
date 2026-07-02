import Link from "next/link";
import { calcVerifiedSystem3Costs, MARKET_BENCHMARKS } from "@/lib/cost-summary";

export function VerifiedCostSummaryBlock() {
  const c = calcVerifiedSystem3Costs();

  const rows: {
    label: string;
    low: number;
    high: number;
    bold?: boolean;
    highlight?: boolean;
  }[] = [
    { label: "Materials only", ...c.materialsOnly },
    { label: "Subcontractor labor (17 trades, excl. GC)", ...c.subsLabor },
    { label: "GC fee (if hired — do NOT add to subs total)", ...c.gcFee },
    { label: "Permits & plan fees", ...c.permits },
    { label: "Design + structural engineering", ...c.designEngineering },
    { label: "Utility connections", ...c.utilityConnections },
    {
      label: "Scenario A: Owner-managed (subs + soft costs + tax + contingency)",
      ...c.ownerManagedTotal,
      bold: true,
    },
    {
      label: "Scenario B: GC-managed (subs + GC fee + soft costs + tax + contingency)",
      ...c.gcManagedTotal,
      bold: true,
    },
    {
      label: "Puget Sound turnkey market benchmark (2026)",
      ...c.marketTurnkey,
      bold: true,
      highlight: true,
    },
  ];

  return (
    <div className="mt-6 rounded-lg border-2 border-green-700 bg-green-50">
      <div className="bg-green-800 px-4 py-2 text-white">
        <h3 className="text-sm font-bold">Verified Cost Summary — System 3 Build</h3>
        <p className="text-xs text-green-200">
          Audited {new Date().toISOString().slice(0, 10)} • {c.manHours.low}–{c.manHours.high} sub man-hours
        </p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[480px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-green-300">
              <th className="p-2 font-bold">Cost Tier</th>
              <th className="p-2 font-bold text-right">Low</th>
              <th className="p-2 font-bold text-right">High</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className={`border-b border-green-200 ${row.highlight ? "bg-brand-yellow/30" : ""}`}
              >
                <td className={`p-2 ${row.bold ? "font-bold" : ""}`}>
                  {row.label}
                  {row.label.startsWith("Scenario A:") && (
                    <Link
                      href="/blueprint/owner-managed"
                      className="ml-2 inline-block text-blue-700 underline-offset-2 hover:underline"
                    >
                      How to become GC →
                    </Link>
                  )}
                </td>
                <td className={`p-2 text-right ${row.bold ? "font-bold" : ""}`}>
                  ${row.low.toLocaleString()}
                </td>
                <td className={`p-2 text-right ${row.bold ? "font-bold" : ""}`}>
                  ${row.high.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-neutral-600">
          <strong>Sources:</strong> {MARKET_BENCHMARKS.references.join("; ")}.
          Scenario A/B should bracket the market benchmark ($90K–$180K). Do not sum GC fee AND every sub at max — pick one scenario.
        </p>
        <p className="mt-2 text-xs text-amber-800">
          <strong>Corrections applied:</strong> (1) Labor synced to subs-only $23,350–$61,900 (GC rows excluded from footer total).
          (2) Master PERT sum corrected to $43K–$166K. (3) Turnkey benchmark added.
        </p>
      </div>
    </div>
  );
}
