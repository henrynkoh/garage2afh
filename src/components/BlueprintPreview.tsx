import { BLUEPRINT_META, BLUEPRINT_SECTIONS } from "@/content/blueprint-guide";
import { SystemsFlowchart, ComplianceFlowchart } from "@/components/Flowcharts";
import { BlueprintDownloadButton } from "@/components/BlueprintDownloadButton";
import Link from "next/link";
import {
  MasterPertSummaryBlock,
  PertPlanBlock,
  RoadmapPertBlock,
  getPertPlanForSection,
} from "@/components/PertPlanBlock";
import { System3ConversionBuildBlock } from "@/components/System3ConversionBuildBlock";
import { System3LaborHiringBlock } from "@/components/System3LaborHiringBlock";

type BlueprintPreviewProps = {
  recipientName?: string;
};

export function BlueprintPreview({ recipientName }: BlueprintPreviewProps) {
  const downloadUrl = recipientName
    ? `/api/blueprint/download?name=${encodeURIComponent(recipientName)}`
    : "/api/blueprint/download";

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-left text-neutral-800">
      {/* Cover */}
      <header className="border-2 border-black bg-neutral-50">
        <div className="bg-black px-6 py-8 text-center text-white">
          <h1 className="text-2xl font-bold sm:text-3xl">{BLUEPRINT_META.title}</h1>
          <p className="mt-2 text-sm text-neutral-300">{BLUEPRINT_META.subtitle}</p>
        </div>
        <div className="bg-brand-yellow px-4 py-3 text-center text-sm font-bold text-black">
          CONTRACTING &amp; RENOVATION PROFESSIONALS BUILDING AFH &amp; SENIOR CARE
          PROPERTIES
        </div>
        <div className="space-y-1 px-6 py-6 text-center text-sm text-neutral-600">
          {recipientName && (
            <p className="text-base font-semibold text-neutral-900">
              Prepared for: {recipientName}
            </p>
          )}
          <p>{BLUEPRINT_META.version}</p>
          <p>{BLUEPRINT_META.company}</p>
          <p>{BLUEPRINT_META.regions}</p>
          <p className="pt-2 text-xs text-neutral-500">{BLUEPRINT_META.disclaimer}</p>
        </div>
      </header>

      {/* Review notice + top download */}
      <div className="mt-8 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
        Review the full blueprint below. When you&apos;re satisfied with the content,
        click <strong>Download Your Free Copy Now</strong> to save your PDF.
      </div>

      <div className="mt-6">
        <BlueprintDownloadButton downloadUrl={downloadUrl} />
        <p className="mt-4 text-center text-sm">
          <Link
            href="/blueprint/owner-managed"
            className="font-semibold text-blue-700 underline-offset-2 hover:underline"
          >
            Scenario A: How to register as your own GC in Washington →
          </Link>
        </p>
      </div>

      {/* Table of contents */}
      <nav className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold text-neutral-900">Table of Contents</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {BLUEPRINT_SECTIONS.map((section, index) => (
            <li key={section.title}>
              <a
                href={`#section-${index + 1}`}
                className="text-neutral-700 underline-offset-2 hover:text-black hover:underline"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Pipeline diagrams */}
      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-bold text-neutral-900">Visual Pipeline Reference</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-6">
          <div className="w-full max-w-sm border border-neutral-200 shadow-sm">
            <SystemsFlowchart />
          </div>
          <div className="w-full max-w-sm border border-neutral-200 shadow-sm">
            <ComplianceFlowchart />
          </div>
        </div>
      </section>

      {/* All sections */}
      <div className="mt-10 space-y-12">
        {BLUEPRINT_SECTIONS.map((section, index) => (
          <section
            key={section.title}
            id={`section-${index + 1}`}
            className="scroll-mt-6 border-t border-neutral-200 pt-8"
          >
            <h2 className="text-xl font-bold text-neutral-900">
              {index + 1}. {section.title}
            </h2>
            {section.subtitle && (
              <p className="mt-1 text-sm font-medium text-neutral-500">
                {section.subtitle}
              </p>
            )}

            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-sm leading-relaxed text-neutral-700">
                  {paragraph}
                </p>
              ))}
            </div>

            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.checklist && (
              <div className="mt-5 rounded border border-neutral-200 bg-neutral-50 p-4">
                <h3 className="text-sm font-bold text-neutral-900">Checklist</h3>
                <ul className="mt-3 space-y-2">
                  {section.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm text-neutral-700"
                    >
                      <span className="text-neutral-400">☐</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {section.title === "The 8-System Framework (Overview)" && (
              <MasterPertSummaryBlock />
            )}

            {(() => {
              const pertPlan = getPertPlanForSection(section.title);
              return pertPlan ? <PertPlanBlock plan={pertPlan} /> : null;
            })()}

            {section.title.startsWith("System 3 —") && (
              <>
                <System3ConversionBuildBlock />
                <System3LaborHiringBlock />
              </>
            )}

            {section.title === "90-Day Launch Roadmap" && <RoadmapPertBlock />}
          </section>
        ))}
      </div>

      {/* Bottom download */}
      <footer className="mt-16 border-t-2 border-black pt-10 pb-6 text-center">
        <p className="mb-2 text-lg font-bold text-neutral-900">
          Ready to save your copy?
        </p>
        <p className="mb-6 text-sm text-neutral-600">
          Download the complete PDF with your name on the cover — all 8 systems,
          checklists, 90-day roadmap, and WA compliance guidance.
        </p>
        <BlueprintDownloadButton downloadUrl={downloadUrl} />
        <p className="mt-8 text-xs text-neutral-400">
          {BLUEPRINT_META.company} • {BLUEPRINT_META.regions}
        </p>
      </footer>
    </article>
  );
}
