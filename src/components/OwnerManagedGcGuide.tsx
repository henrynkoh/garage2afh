import Link from "next/link";
import {
  SCENARIO_A_OVERVIEW,
  WA_GC_KEY_FACTS,
  GC_REGISTRATION_STEPS,
  GC_STARTUP_TIMELINE,
  GC_STARTUP_COSTS,
  SPECIALTY_TRADES_WA,
  OWNER_MANAGED_DAILY_PLAYBOOK,
  LOCAL_LNI_OFFICES,
  SCENARIO_A_NEXT_STEPS,
  SCENARIO_A_VS_B,
} from "@/content/scenario-a-owner-gc-guide";
import { calcVerifiedSystem3Costs } from "@/lib/cost-summary";

export function OwnerManagedGcGuide() {
  const costs = calcVerifiedSystem3Costs();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-left text-neutral-800">
      <header className="border-2 border-black">
        <div className="bg-green-800 px-6 py-8 text-white">
          <p className="text-xs font-medium uppercase tracking-wide text-green-200">
            Scenario A — Owner-Managed
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{SCENARIO_A_OVERVIEW.title}</h1>
          <p className="mt-2 text-sm text-green-100">{SCENARIO_A_OVERVIEW.subtitle}</p>
        </div>
        <div className="bg-brand-yellow px-4 py-3 text-center text-sm font-bold text-black">
          Verified project range: ${costs.ownerManagedTotal.low.toLocaleString()} – $
          {costs.ownerManagedTotal.high.toLocaleString()}
        </div>
      </header>

      <div className="mt-6 space-y-4">
        {SCENARIO_A_OVERVIEW.summary.map((p) => (
          <p key={p.slice(0, 40)} className="text-sm leading-relaxed text-neutral-700">
            {p}
          </p>
        ))}
      </div>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">{WA_GC_KEY_FACTS.title}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
          {WA_GC_KEY_FACTS.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">5-Step GC Registration Process</h2>
        <div className="mt-6 space-y-6">
          {GC_REGISTRATION_STEPS.map((step) => (
            <div key={step.step} className="rounded-lg border-2 border-neutral-200 bg-neutral-50">
              <div className="flex flex-wrap items-baseline justify-between gap-2 bg-black px-4 py-3 text-white">
                <h3 className="font-bold">
                  Step {step.step}: {step.title}
                </h3>
                <span className="text-xs text-neutral-300">
                  {step.timeline} • ${step.costLow.toLocaleString()}–$
                  {step.costHigh.toLocaleString()}
                </span>
              </div>
              <ul className="list-disc space-y-2 p-4 pl-8 text-sm text-neutral-700">
                {step.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {step.links.length > 0 && (
                <div className="border-t border-neutral-200 px-4 py-2 text-xs">
                  {step.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-4 text-blue-700 underline-offset-2 hover:underline"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">{GC_STARTUP_TIMELINE.title}</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Optimistic: {GC_STARTUP_TIMELINE.optimisticWeeks} week • Typical:{" "}
          {GC_STARTUP_TIMELINE.typicalWeeksLow}–{GC_STARTUP_TIMELINE.typicalWeeksHigh} weeks
        </p>
        <div className="mt-4 space-y-2">
          {GC_STARTUP_TIMELINE.phases.map((p) => (
            <div
              key={p.phase}
              className="flex flex-wrap gap-2 rounded border border-neutral-200 bg-white px-3 py-2 text-sm"
            >
              <span className="font-semibold">{p.phase}</span>
              <span className="text-neutral-500">→ {p.days}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          <strong>Pro tip:</strong> {GC_STARTUP_TIMELINE.proTip}
        </p>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">{GC_STARTUP_COSTS.title}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-100">
                <th className="p-2 font-bold">Item</th>
                <th className="p-2 font-bold">Frequency</th>
                <th className="p-2 font-bold text-right">Low</th>
                <th className="p-2 font-bold text-right">High</th>
              </tr>
            </thead>
            <tbody>
              {GC_STARTUP_COSTS.lineItems.map((row) => (
                <tr key={row.item} className="border-b border-neutral-200">
                  <td className="p-2">{row.item}</td>
                  <td className="p-2 text-neutral-500">{row.frequency}</td>
                  <td className="p-2 text-right">${row.low.toLocaleString()}</td>
                  <td className="p-2 text-right">${row.high.toLocaleString()}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-black bg-brand-yellow/20 font-bold">
                <td className="p-2" colSpan={2}>
                  Total initial outlay
                </td>
                <td className="p-2 text-right">${GC_STARTUP_COSTS.totalLow.toLocaleString()}</td>
                <td className="p-2 text-right">${GC_STARTUP_COSTS.totalHigh.toLocaleString()}</td>
              </tr>
              <tr className="bg-neutral-50">
                <td className="p-2" colSpan={2}>
                  Ongoing annual (renewal + bond + insurance)
                </td>
                <td className="p-2 text-right">${GC_STARTUP_COSTS.annualOngoingLow.toLocaleString()}</td>
                <td className="p-2 text-right">${GC_STARTUP_COSTS.annualOngoingHigh.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-neutral-500">Not included in startup costs:</p>
        <ul className="mt-1 list-disc pl-5 text-xs text-neutral-600">
          {GC_STARTUP_COSTS.notIncluded.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">Specialty Trades — Separate Licenses Required</h2>
        <p className="mt-2 text-sm text-neutral-600">
          As a registered GC you may supervise most work, but these trades require separate
          licensing — subcontract to qualified parties.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-100">
                <th className="p-2 font-bold">Trade</th>
                <th className="p-2 font-bold">WA License</th>
                <th className="p-2 font-bold">Requirement</th>
              </tr>
            </thead>
            <tbody>
              {SPECIALTY_TRADES_WA.map((row) => (
                <tr key={row.trade} className="border-b border-neutral-200 align-top">
                  <td className="p-2 font-medium">{row.trade}</td>
                  <td className="p-2">{row.license}</td>
                  <td className="p-2 text-neutral-600">{row.requirement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">{OWNER_MANAGED_DAILY_PLAYBOOK.title}</h2>
        <div className="mt-4 space-y-4">
          {OWNER_MANAGED_DAILY_PLAYBOOK.weeks.map((w) => (
            <div key={w.week} className="rounded border border-neutral-200 p-4">
              <h3 className="font-bold text-neutral-900">{w.week}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700">
                {w.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">{SCENARIO_A_VS_B.title}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-100">
                <th className="p-2 font-bold">Factor</th>
                <th className="p-2 font-bold">Scenario A (You as GC)</th>
                <th className="p-2 font-bold">Scenario B (Hire GC)</th>
              </tr>
            </thead>
            <tbody>
              {SCENARIO_A_VS_B.rows.map((row) => (
                <tr key={row.factor} className="border-b border-neutral-200">
                  <td className="p-2 font-medium">{row.factor}</td>
                  <td className="p-2">{row.scenarioA}</td>
                  <td className="p-2">{row.scenarioB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">Local L&amp;I Offices — Puget Sound</h2>
        <div className="mt-4 space-y-3">
          {LOCAL_LNI_OFFICES.map((office) => (
            <div key={office.city} className="rounded border border-neutral-200 p-3 text-sm">
              <p className="font-bold">{office.city}</p>
              <p className="text-neutral-600">{office.address}</p>
              <p className="text-neutral-500">Serves: {office.serves}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold">Garage Conversion — No Special GC Endorsement</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
          <li>Standard GC registration covers garage-to-bedroom / ADU conversion work.</li>
          <li>Building permits are always required — plans must address habitable space code (egress, insulation, ceiling height, energy code, parking replacement).</li>
          <li>Subcontract electrical, plumbing, and HVAC to licensed specialty contractors.</li>
          <li>AFH licensing (DSHS) and WABO compliance are separate from GC registration — budget per project.</li>
          <li>Your Garage2AFH knowledge (Kent, Tumwater, Puyallup, Auburn markets) is a competitive edge under your own GC registration.</li>
        </ul>
      </section>

      <section className="mt-10 border-t-2 border-black pt-8">
        <h2 className="text-xl font-bold">Next Steps Checklist</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-neutral-700">
          {SCENARIO_A_NEXT_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10 rounded border border-neutral-200 bg-neutral-50 p-4 text-sm">
        <h2 className="font-bold">Official Sources &amp; Contact</h2>
        <p className="mt-2 text-neutral-600">
          L&amp;I: {SCENARIO_A_OVERVIEW.contact.lniPhone} • {SCENARIO_A_OVERVIEW.contact.note}
        </p>
        <ul className="mt-3 space-y-1">
          {SCENARIO_A_OVERVIEW.officialSources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline-offset-2 hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-10 border-t border-neutral-200 pt-6 text-center">
        <Link
          href="/blueprint/preview"
          className="text-sm font-semibold text-blue-700 underline-offset-2 hover:underline"
        >
          ← Back to Blueprint Preview
        </Link>
      </footer>
    </article>
  );
}
