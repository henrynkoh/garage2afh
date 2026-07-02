import {
  LABOR_DISCOVERY_SOURCES,
  LABOR_TRADES,
  TOP_GC_AND_REMODELERS,
  FACEBOOK_AND_COMMUNITY_GROUPS,
  calcLaborTotals,
  calcLaborSubsOnly,
  calcLaborGCOnly,
  type LaborProviderListing,
} from "@/content/system3-labor-hiring";

function ProviderTable({
  title,
  providers,
}: {
  title: string;
  providers: LaborProviderListing[];
}) {
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-neutral-900">{title}</h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-neutral-300 bg-neutral-100">
              <th className="p-2 font-bold">#</th>
              <th className="p-2 font-bold">Name</th>
              <th className="p-2 font-bold">Trade</th>
              <th className="p-2 font-bold">Location</th>
              <th className="p-2 font-bold">Contact</th>
              <th className="p-2 font-bold">Rate / Fee</th>
              <th className="p-2 font-bold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((p) => (
              <tr key={p.rank} className="border-b border-neutral-200 align-top">
                <td className="p-2 font-medium">{p.rank}</td>
                <td className="p-2">
                  <a
                    href={p.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline-offset-2 hover:underline"
                  >
                    {p.name}
                  </a>
                </td>
                <td className="p-2">{p.trade}</td>
                <td className="p-2 text-neutral-600">{p.location}</td>
                <td className="p-2 whitespace-nowrap">{p.contact}</td>
                <td className="p-2 font-medium">{p.hourlyOrFee}</td>
                <td className="p-2 text-neutral-600">{p.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function System3LaborHiringBlock() {
  const totals = calcLaborTotals();
  const subsOnly = calcLaborSubsOnly();
  const gcOnly = calcLaborGCOnly();

  return (
    <div className="mt-6 space-y-6 rounded-lg border-2 border-neutral-800 bg-white">
      <div className="bg-neutral-800 px-4 py-3 text-white">
        <h3 className="text-sm font-bold">
          Labor Hiring Guide — All Trades for Garage AFH Conversion
        </h3>
        <p className="mt-1 text-xs text-neutral-300">
          GC &amp; specialty subs • hourly &amp; project costs • man-hours • sourcing channels
        </p>
      </div>

      <div className="px-4">
        <h4 className="text-sm font-bold text-neutral-900">
          Where to Find Labor — Market Sources
        </h4>
        <p className="mt-1 text-xs text-neutral-600">
          Always verify WA L&amp;I license before hire. Facebook/Nextdoor referrals are
          starting points — not substitutes for license and insurance checks.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-100">
                <th className="p-2 font-bold">Source</th>
                <th className="p-2 font-bold">Type</th>
                <th className="p-2 font-bold">Best For</th>
                <th className="p-2 font-bold">Link / Search</th>
                <th className="p-2 font-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {LABOR_DISCOVERY_SOURCES.map((s) => (
                <tr key={s.source} className="border-b border-neutral-200 align-top">
                  <td className="p-2 font-semibold">{s.source}</td>
                  <td className="p-2">{s.type}</td>
                  <td className="p-2">{s.bestFor}</td>
                  <td className="p-2">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 underline-offset-2 hover:underline"
                    >
                      Open
                    </a>
                  </td>
                  <td className="p-2 text-neutral-600">{s.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h4 className="mt-6 text-sm font-bold text-neutral-900">
          Facebook, Nextdoor &amp; Community Groups to Search
        </h4>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-brand-yellow/30">
                <th className="p-2 font-bold">Group / Platform</th>
                <th className="p-2 font-bold">Platform</th>
                <th className="p-2 font-bold">Search Terms</th>
                <th className="p-2 font-bold">Use For</th>
              </tr>
            </thead>
            <tbody>
              {FACEBOOK_AND_COMMUNITY_GROUPS.map((g) => (
                <tr key={g.name} className="border-b border-neutral-200">
                  <td className="p-2 font-medium">{g.name}</td>
                  <td className="p-2">{g.platform}</td>
                  <td className="p-2 text-neutral-600">{g.search}</td>
                  <td className="p-2">{g.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ProviderTable
          title="Top 10 General Contractors & Remodelers (Puget Sound)"
          providers={TOP_GC_AND_REMODELERS}
        />
      </div>

      <div className="border-t border-neutral-200 px-4 pt-4">
        <h4 className="text-sm font-bold text-neutral-900">
          Complete Trade Labor Table — Hourly, Project Cost &amp; Man-Hours
        </h4>
        <p className="mt-1 text-xs text-neutral-500">
          Typical 400 SF garage-to-AFH conversion • Puget Sound 2026 labor market
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-brand-yellow/30">
                <th className="p-2 font-bold">Category</th>
                <th className="p-2 font-bold">Trade / Role</th>
                <th className="p-2 font-bold">Type</th>
                <th className="p-2 font-bold text-right">$/Hr Low</th>
                <th className="p-2 font-bold text-right">$/Hr High</th>
                <th className="p-2 font-bold text-right">Man-Hrs Low</th>
                <th className="p-2 font-bold text-right">Man-Hrs High</th>
                <th className="p-2 font-bold text-right">Project $ Low</th>
                <th className="p-2 font-bold text-right">Project $ High</th>
                <th className="p-2 font-bold">Crew</th>
                <th className="p-2 font-bold">WA License</th>
              </tr>
            </thead>
            <tbody>
              {LABOR_TRADES.map((row) => (
                <tr
                  key={`${row.category}-${row.trade}`}
                  className="border-b border-neutral-100 align-top"
                >
                  <td className="p-2 text-neutral-600">{row.category}</td>
                  <td className="p-2 font-medium">{row.trade}</td>
                  <td className="p-2">{row.contractorType}</td>
                  <td className="p-2 text-right">${row.hourlyRateLow}</td>
                  <td className="p-2 text-right">${row.hourlyRateHigh}</td>
                  <td className="p-2 text-right">{row.manHoursLow}</td>
                  <td className="p-2 text-right">{row.manHoursHigh}</td>
                  <td className="p-2 text-right font-medium">
                    ${row.projectCostLow.toLocaleString()}
                  </td>
                  <td className="p-2 text-right font-medium">
                    ${row.projectCostHigh.toLocaleString()}
                  </td>
                  <td className="p-2 text-neutral-600">{row.crewTypical}</td>
                  <td className="p-2 text-neutral-600">{row.waLicense}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              {totals.byCategory.map((cat) => (
                <tr key={cat.category} className="border-t border-neutral-200 bg-neutral-50">
                  <td colSpan={5} className="p-2 font-semibold">
                    Subtotal — {cat.category}
                  </td>
                  <td className="p-2 text-right font-semibold">{cat.manHoursLow}</td>
                  <td className="p-2 text-right font-semibold">{cat.manHoursHigh}</td>
                  <td className="p-2 text-right font-semibold">
                    ${cat.projectCostLow.toLocaleString()}
                  </td>
                  <td className="p-2 text-right font-semibold">
                    ${cat.projectCostHigh.toLocaleString()}
                  </td>
                  <td colSpan={2} />
                </tr>
              ))}
              <tr className="border-t-2 border-black bg-neutral-800 text-white">
                <td colSpan={5} className="p-2 font-bold">
                  SUBS ONLY (excl. GC — use for owner-managed)
                </td>
                <td className="p-2 text-right font-bold">{subsOnly.totalManHoursLow}</td>
                <td className="p-2 text-right font-bold">{subsOnly.totalManHoursHigh}</td>
                <td className="p-2 text-right font-bold">
                  ${subsOnly.totalLaborCostLow.toLocaleString()}
                </td>
                <td className="p-2 text-right font-bold">
                  ${subsOnly.totalLaborCostHigh.toLocaleString()}
                </td>
                <td colSpan={2} />
              </tr>
              <tr className="bg-neutral-700 text-white">
                <td colSpan={5} className="p-2 font-bold">
                  GC FEE ONLY (use instead of self-coordinating subs)
                </td>
                <td className="p-2 text-right font-bold">{gcOnly.manHoursLow}</td>
                <td className="p-2 text-right font-bold">{gcOnly.manHoursHigh}</td>
                <td className="p-2 text-right font-bold">
                  ${gcOnly.totalLaborCostLow.toLocaleString()}
                </td>
                <td className="p-2 text-right font-bold">
                  ${gcOnly.totalLaborCostHigh.toLocaleString()}
                </td>
                <td colSpan={2} />
              </tr>
              <tr className="border-t border-neutral-400 bg-neutral-200 text-neutral-600">
                <td colSpan={5} className="p-2 text-xs italic">
                  Reference: all trades summed (do not use for budgeting — double-counts GC + subs)
                </td>
                <td className="p-2 text-right text-xs">{totals.totalManHoursLow}</td>
                <td className="p-2 text-right text-xs">{totals.totalManHoursHigh}</td>
                <td className="p-2 text-right text-xs">
                  ${totals.totalLaborCostLow.toLocaleString()}
                </td>
                <td className="p-2 text-right text-xs">
                  ${totals.totalLaborCostHigh.toLocaleString()}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-4 space-y-3">
          <h4 className="text-sm font-bold text-neutral-900">
            Hiring Notes by Trade
          </h4>
          {LABOR_TRADES.map((row) => (
            <div
              key={`note-${row.trade}`}
              className="rounded border border-neutral-200 bg-neutral-50 p-2 text-xs"
            >
              <span className="font-semibold">{row.trade}:</span>{" "}
              {row.hiringNotes}
              <span className="text-neutral-500">
                {" "}
                | Sources: {row.sourcingChannels.join(", ")}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 pb-4 text-xs text-neutral-500">
          <strong>Important:</strong> The TOTAL row sums all 19 trades including GC lines — use subs-only
          ($23,350–$61,900) if self-managing, OR GC fee ($11,500–$43,000) if hiring a turnkey GC — not both.
          Project $ may include pass-through materials on lump-sum bids. Verify licenses at{" "}
          <a href="https://secure.lni.wa.gov/verify" className="underline">
            secure.lni.wa.gov/verify
          </a>
          .
        </p>
      </div>
    </div>
  );
}
