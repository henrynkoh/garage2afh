import { SystemsFlowchart, ComplianceFlowchart } from "./Flowcharts";

export function FlowchartGallery() {
  return (
    <section className="mx-auto my-10 max-w-4xl px-4">
      <div className="flex flex-wrap items-start justify-center gap-6">
        <div className="w-full max-w-[45%] min-w-[280px] border border-neutral-200 shadow-md">
          <SystemsFlowchart />
        </div>
        <div className="w-full max-w-[45%] min-w-[280px] border border-neutral-200 shadow-md">
          <ComplianceFlowchart />
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-lg text-neutral-700">
        Visual maps of every system you need: Zoning &amp; Licensing, Permit Processes,
        Garage-to-Bedroom Conversions, WABO/DSHS Compliance, Staffing, Marketing for AFH
        Placements, Financials, and AI Automation Workflows.
      </p>
    </section>
  );
}
