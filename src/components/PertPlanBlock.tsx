import {
  MASTER_PERT_SUMMARY,
  SYSTEM_PERT_PLANS,
  ROADMAP_PERT,
  calcPertExpectedDays,
  type SystemPertPlan,
} from "@/content/blueprint-pert";

type PertPlanBlockProps = {
  plan: SystemPertPlan;
};

export function PertPlanBlock({ plan }: PertPlanBlockProps) {
  const expectedDays = calcPertExpectedDays(
    plan.timelineOptimisticDays,
    plan.timelineMostLikelyDays,
    plan.timelinePessimisticDays
  );

  return (
    <div className="mt-6 rounded-lg border-2 border-black bg-neutral-50">
      <div className="bg-brand-yellow px-4 py-2">
        <h3 className="text-sm font-bold text-black">
          PERT Project Plan — System {plan.systemNumber}
        </h3>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div className="rounded border border-neutral-200 bg-white p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-neutral-500">
            Cost Estimate
          </p>
          <p className="mt-1 text-lg font-bold text-neutral-900">
            {plan.costEstimateTotal}
          </p>
          <ul className="mt-2 space-y-1 text-xs text-neutral-600">
            {plan.costBreakdown.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded border border-neutral-200 bg-white p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-neutral-500">
            Timeline (PERT)
          </p>
          <dl className="mt-2 space-y-1 text-sm text-neutral-700">
            <div className="flex justify-between">
              <dt>Optimistic (O):</dt>
              <dd className="font-medium">{plan.timelineOptimisticDays} days</dd>
            </div>
            <div className="flex justify-between">
              <dt>Most Likely (M):</dt>
              <dd className="font-medium">{plan.timelineMostLikelyDays} days</dd>
            </div>
            <div className="flex justify-between">
              <dt>Pessimistic (P):</dt>
              <dd className="font-medium">{plan.timelinePessimisticDays} days</dd>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-neutral-900">
              <dt>Expected (O+4M+P)/6:</dt>
              <dd>{expectedDays} days</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-neutral-200 px-4 py-3 text-sm">
        <p>
          <span className="font-semibold">Dependencies:</span>{" "}
          {plan.dependencies.join("; ")}
        </p>
        <p className="mt-1">
          <span className="font-semibold">Critical Path:</span> {plan.criticalPath}
        </p>
      </div>

      <div className="space-y-4 border-t border-neutral-200 p-4">
        <h4 className="text-sm font-bold text-neutral-900">
          Activities &amp; Daily Tasks
        </h4>
        {plan.activities.map((activity) => (
          <div
            key={activity.id}
            className="rounded border border-neutral-200 bg-white p-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-neutral-900">
                [{activity.id}] {activity.name}
              </p>
              <p className="text-xs text-neutral-500">
                {activity.durationDays} days • {activity.costRange}
                {activity.predecessor && ` • After ${activity.predecessor}`}
              </p>
            </div>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs text-neutral-700">
              {activity.dailyTasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MasterPertSummaryBlock() {
  const expectedDays = calcPertExpectedDays(
    MASTER_PERT_SUMMARY.timelineOptimisticDays,
    MASTER_PERT_SUMMARY.timelineMostLikelyDays,
    MASTER_PERT_SUMMARY.timelinePessimisticDays
  );

  return (
    <div className="mt-6 rounded-lg border-2 border-black">
      <div className="bg-black px-4 py-3 text-white">
        <h3 className="text-sm font-bold">{MASTER_PERT_SUMMARY.title}</h3>
      </div>
      <div className="p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase text-neutral-500">
              Total Project Cost
            </p>
            <p className="text-lg font-bold">{MASTER_PERT_SUMMARY.totalCostRange}</p>
            {"totalCostRangeNote" in MASTER_PERT_SUMMARY && (
              <p className="mt-1 text-xs text-neutral-600">
                {(MASTER_PERT_SUMMARY as { totalCostRangeNote?: string }).totalCostRangeNote}
              </p>
            )}
            <p className="mt-1 text-xs text-neutral-500">
              {MASTER_PERT_SUMMARY.propertyAcquisitionNote}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-neutral-500">
              Total Timeline (PERT Expected)
            </p>
            <p className="text-lg font-bold">{expectedDays} days (~{Math.round(expectedDays / 30)} months)</p>
            <p className="text-xs text-neutral-600">
              O: {MASTER_PERT_SUMMARY.timelineOptimisticDays}d • M:{" "}
              {MASTER_PERT_SUMMARY.timelineMostLikelyDays}d • P:{" "}
              {MASTER_PERT_SUMMARY.timelinePessimisticDays}d
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm">
          <span className="font-semibold">Master Critical Path:</span>{" "}
          {MASTER_PERT_SUMMARY.criticalPath}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-100">
                <th className="p-2 font-bold">System</th>
                <th className="p-2 font-bold">Phase</th>
                <th className="p-2 font-bold">Timeline</th>
                <th className="p-2 font-bold">Cost Est.</th>
              </tr>
            </thead>
            <tbody>
              {MASTER_PERT_SUMMARY.systemSequence.map((row) => (
                <tr key={row.system} className="border-b border-neutral-200">
                  <td className="p-2 font-medium">{row.system}</td>
                  <td className="p-2">{row.name}</td>
                  <td className="p-2">{row.days} days</td>
                  <td className="p-2">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function RoadmapPertBlock() {
  return (
    <div className="mt-6 rounded-lg border-2 border-black bg-neutral-50">
      <div className="bg-brand-yellow px-4 py-2">
        <h3 className="text-sm font-bold text-black">{ROADMAP_PERT.title}</h3>
      </div>
      <p className="px-4 pt-3 text-sm text-neutral-600">
        Total: {ROADMAP_PERT.costEstimateTotal} over {ROADMAP_PERT.timelineDays} days
      </p>
      <div className="space-y-4 p-4">
        {ROADMAP_PERT.phases.map((phase) => (
          <div
            key={phase.days}
            className="rounded border border-neutral-200 bg-white p-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-bold text-neutral-900">{phase.days}</p>
              <p className="text-xs font-medium text-neutral-500">{phase.cost}</p>
            </div>
            <p className="mt-1 text-sm font-semibold text-neutral-800">{phase.focus}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-neutral-700">
              {phase.dailyHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function getPertPlanForSection(title: string) {
  const match = title.match(/^System (\d+)/);
  if (match) return SYSTEM_PERT_PLANS[parseInt(match[1], 10)] ?? null;
  return null;
}
