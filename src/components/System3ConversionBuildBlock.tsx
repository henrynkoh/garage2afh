import {
  SYSTEM3_MARKET_SURVEY,
  TOP_10_ARCHITECTS,
  TOP_10_LOCAL_DISTRIBUTORS,
  TOP_5_NATIONWIDE_DISTRIBUTORS,
  CONVERSION_MATERIALS,
  SYSTEM3_BUILD_PHASES,
  calcMaterialTotals,
  type VendorListing,
} from "@/content/system3-conversion-build";
import { VerifiedCostSummaryBlock } from "@/components/VerifiedCostSummaryBlock";

function VendorTable({
  title,
  vendors,
}: {
  title: string;
  vendors: VendorListing[];
}) {
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-neutral-900">{title}</h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-neutral-300 bg-neutral-100">
              <th className="p-2 font-bold">#</th>
              <th className="p-2 font-bold">Name</th>
              <th className="p-2 font-bold">Location</th>
              <th className="p-2 font-bold">Specialty</th>
              <th className="p-2 font-bold">Contact</th>
              <th className="p-2 font-bold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.rank} className="border-b border-neutral-200 align-top">
                <td className="p-2 font-medium">{v.rank}</td>
                <td className="p-2">
                  <a
                    href={v.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline-offset-2 hover:underline"
                  >
                    {v.name}
                  </a>
                </td>
                <td className="p-2 text-neutral-600">{v.location}</td>
                <td className="p-2">{v.specialty}</td>
                <td className="p-2 whitespace-nowrap">{v.contact}</td>
                <td className="p-2 text-neutral-600">{v.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function System3ConversionBuildBlock() {
  const totals = calcMaterialTotals();

  return (
    <div className="mt-6 space-y-6 rounded-lg border-2 border-black bg-white">
      <div className="bg-black px-4 py-3 text-white">
        <h3 className="text-sm font-bold">
          Garage-to-Bedroom / ADU Conversion Build — Complete Field Guide
        </h3>
        <p className="mt-1 text-xs text-neutral-300">
          Start-to-finish: architects, materials, sourcing, unit costs &amp; totals
        </p>
      </div>

      <div className="px-4">
        <h4 className="text-sm font-bold text-neutral-900">
          {SYSTEM3_MARKET_SURVEY.title}
        </h4>
        {SYSTEM3_MARKET_SURVEY.summary.map((p) => (
          <p key={p.slice(0, 50)} className="mt-2 text-sm text-neutral-700">
            {p}
          </p>
        ))}
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          {SYSTEM3_MARKET_SURVEY.selectionCriteria.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <VendorTable title="Top 10 AFH / ADU Conversion Architects (Puget Sound)" vendors={TOP_10_ARCHITECTS} />
      </div>

      <div className="border-t border-neutral-200 px-4 pt-4">
        <h4 className="text-sm font-bold text-neutral-900">
          Build Phases — Start to Finish
        </h4>
        <div className="mt-3 space-y-3">
          {SYSTEM3_BUILD_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="rounded border border-neutral-200 bg-neutral-50 p-3"
            >
              <p className="font-semibold text-neutral-900">{phase.phase}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-neutral-700">
                {phase.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-neutral-200 px-4 pt-4">
        <h4 className="text-sm font-bold text-neutral-900">
          Complete Materials List — Unit, Qty, Price &amp; Line Total
        </h4>
        <p className="mt-1 text-xs text-neutral-500">
          Typical 400 SF garage-to-2-bedroom AFH conversion (Puget Sound 2026 pricing)
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-brand-yellow/30">
                <th className="p-2 font-bold">Category</th>
                <th className="p-2 font-bold">Item</th>
                <th className="p-2 font-bold">Unit</th>
                <th className="p-2 font-bold text-right">Qty</th>
                <th className="p-2 font-bold text-right">Unit $ Low</th>
                <th className="p-2 font-bold text-right">Unit $ High</th>
                <th className="p-2 font-bold text-right">Total $ Low</th>
                <th className="p-2 font-bold text-right">Total $ High</th>
                <th className="p-2 font-bold">Source</th>
              </tr>
            </thead>
            <tbody>
              {CONVERSION_MATERIALS.map((m) => {
                const totalLow = Math.round(m.qtyTypical * m.unitPriceLow);
                const totalHigh = Math.round(m.qtyTypical * m.unitPriceHigh);
                return (
                  <tr
                    key={`${m.category}-${m.item}`}
                    className="border-b border-neutral-100 align-top"
                  >
                    <td className="p-2 text-neutral-600">{m.category}</td>
                    <td className="p-2 font-medium">{m.item}</td>
                    <td className="p-2">{m.unit}</td>
                    <td className="p-2 text-right">{m.qtyTypical}</td>
                    <td className="p-2 text-right">${m.unitPriceLow.toFixed(2)}</td>
                    <td className="p-2 text-right">${m.unitPriceHigh.toFixed(2)}</td>
                    <td className="p-2 text-right font-medium">${totalLow.toLocaleString()}</td>
                    <td className="p-2 text-right font-medium">${totalHigh.toLocaleString()}</td>
                    <td className="p-2 text-neutral-600">{m.primarySources.join(", ")}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              {totals.byCategory.map((cat) => (
                <tr key={cat.category} className="border-t border-neutral-200 bg-neutral-50">
                  <td colSpan={6} className="p-2 font-semibold">
                    Subtotal — {cat.category}
                  </td>
                  <td className="p-2 text-right font-semibold">
                    ${cat.subtotalLow.toLocaleString()}
                  </td>
                  <td className="p-2 text-right font-semibold">
                    ${cat.subtotalHigh.toLocaleString()}
                  </td>
                  <td />
                </tr>
              ))}
              <tr className="border-t-2 border-black bg-brand-yellow/20">
                <td colSpan={6} className="p-2 font-bold">
                  Materials Subtotal
                </td>
                <td className="p-2 text-right font-bold">
                  ${totals.materialsSubtotalLow.toLocaleString()}
                </td>
                <td className="p-2 text-right font-bold">
                  ${totals.materialsSubtotalHigh.toLocaleString()}
                </td>
                <td />
              </tr>
              <tr className="bg-neutral-50">
                <td colSpan={6} className="p-2 font-semibold">
                  Labor (GC + licensed trades)
                </td>
                <td className="p-2 text-right font-semibold">
                  ${totals.laborEstimateLow.toLocaleString()}
                </td>
                <td className="p-2 text-right font-semibold">
                  ${totals.laborEstimateHigh.toLocaleString()}
                </td>
                <td />
              </tr>
              <tr className="bg-neutral-50">
                <td colSpan={6} className="p-2 font-semibold">
                  Permits &amp; plan fees
                </td>
                <td className="p-2 text-right font-semibold">
                  ${totals.permitFeesLow.toLocaleString()}
                </td>
                <td className="p-2 text-right font-semibold">
                  ${totals.permitFeesHigh.toLocaleString()}
                </td>
                <td />
              </tr>
              <tr className="border-t-2 border-black bg-black text-white">
                <td colSpan={6} className="p-3 text-base font-bold">
                  OWNER-MANAGED DIRECT TOTAL (materials + labor + permits)
                </td>
                <td className="p-3 text-right text-base font-bold">
                  ${totals.grandTotalLow.toLocaleString()}
                </td>
                <td className="p-3 text-right text-base font-bold">
                  ${totals.grandTotalHigh.toLocaleString()}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>

        <VerifiedCostSummaryBlock />
      </div>

      <div className="border-t border-neutral-200 px-4 pb-4 pt-4">
        <VendorTable
          title="Top 10 Local Material Distribution Centers (Puget Sound)"
          vendors={TOP_10_LOCAL_DISTRIBUTORS}
        />
        <VendorTable
          title="Top 5 Nationwide Material Distribution Centers"
          vendors={TOP_5_NATIONWIDE_DISTRIBUTORS}
        />
        <p className="mt-4 text-xs text-neutral-500">
          Verify all contact info, pricing, and product availability before purchase.
          Prices reflect Puget Sound market estimates for 2026 and vary by project scope,
          lead times, and Pro account status.
        </p>
      </div>
    </div>
  );
}
