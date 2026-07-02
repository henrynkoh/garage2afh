import PDFDocument from "pdfkit";
import { BLUEPRINT_META, BLUEPRINT_SECTIONS } from "@/content/blueprint-guide";
import {
  MASTER_PERT_SUMMARY,
  SYSTEM_PERT_PLANS,
  ROADMAP_PERT,
  calcPertExpectedDays,
  getSystemNumberFromTitle,
  type SystemPertPlan,
} from "@/content/blueprint-pert";
import {
  SYSTEM3_MARKET_SURVEY,
  TOP_10_ARCHITECTS,
  TOP_10_LOCAL_DISTRIBUTORS,
  TOP_5_NATIONWIDE_DISTRIBUTORS,
  CONVERSION_MATERIALS,
  SYSTEM3_BUILD_PHASES,
  calcMaterialTotals,
} from "@/content/system3-conversion-build";
import {
  LABOR_TRADES,
  TOP_GC_AND_REMODELERS,
  calcLaborTotals,
} from "@/content/system3-labor-hiring";
import {
  SCENARIO_A_OVERVIEW,
  GC_REGISTRATION_STEPS,
  GC_STARTUP_COSTS,
  GC_STARTUP_TIMELINE,
  SCENARIO_A_NEXT_STEPS,
} from "@/content/scenario-a-owner-gc-guide";

type PdfDoc = InstanceType<typeof PDFDocument>;

const MARGIN = 50;
const PAGE_WIDTH = 612;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const YELLOW = "#FFCC00";
const BLACK = "#1A1A1A";
const GRAY = "#555555";

type GenerateOptions = {
  recipientName?: string;
};

function ensureSpace(doc: PdfDoc, needed: number) {
  if (doc.y + needed > doc.page.height - MARGIN) {
    doc.addPage();
    doc.y = MARGIN;
  }
}

function wrapText(
  doc: PdfDoc,
  text: string,
  options: { fontSize?: number; color?: string; indent?: number } = {}
) {
  const fontSize = options.fontSize ?? 11;
  const indent = options.indent ?? 0;
  doc
    .fontSize(fontSize)
    .fillColor(options.color ?? BLACK)
    .text(text, MARGIN + indent, doc.y, {
      width: CONTENT_WIDTH - indent,
      align: "left",
    });
}

function addBulletList(doc: PdfDoc, items: string[]) {
  for (const item of items) {
    ensureSpace(doc, 30);
    wrapText(doc, `• ${item}`, { fontSize: 10, indent: 10 });
    doc.moveDown(0.3);
  }
}

function addChecklist(doc: PdfDoc, items: string[]) {
  doc.moveDown(0.3);
  doc.fontSize(10).fillColor(BLACK).text("Checklist:", MARGIN, doc.y);
  doc.moveDown(0.4);
  for (const item of items) {
    ensureSpace(doc, 28);
    wrapText(doc, `☐ ${item}`, { fontSize: 10, indent: 16 });
    doc.moveDown(0.25);
  }
}

function addPertPlan(doc: PdfDoc, plan: SystemPertPlan) {
  const expected = calcPertExpectedDays(
    plan.timelineOptimisticDays,
    plan.timelineMostLikelyDays,
    plan.timelinePessimisticDays
  );

  ensureSpace(doc, 60);
  doc.moveDown(0.5);
  doc.fontSize(11).fillColor(BLACK).font("Helvetica-Bold");
  wrapText(doc, `PERT Plan — System ${plan.systemNumber}`, { fontSize: 11 });
  doc.font("Helvetica");

  wrapText(doc, `Cost: ${plan.costEstimateTotal}`, { fontSize: 9 });
  wrapText(
    doc,
    `Timeline: O=${plan.timelineOptimisticDays}d | M=${plan.timelineMostLikelyDays}d | P=${plan.timelinePessimisticDays}d | Expected=${expected}d`,
    { fontSize: 9 }
  );
  wrapText(doc, `Dependencies: ${plan.dependencies.join("; ")}`, { fontSize: 9 });
  wrapText(doc, `Critical Path: ${plan.criticalPath}`, { fontSize: 9 });
  doc.moveDown(0.3);

  for (const cost of plan.costBreakdown) {
    ensureSpace(doc, 16);
    wrapText(doc, `  • ${cost}`, { fontSize: 8, color: GRAY });
  }
  doc.moveDown(0.4);

  for (const activity of plan.activities) {
    ensureSpace(doc, 40);
    const pred = activity.predecessor ? ` (after ${activity.predecessor})` : "";
    wrapText(
      doc,
      `[${activity.id}] ${activity.name} — ${activity.durationDays}d, ${activity.costRange}${pred}`,
      { fontSize: 9 }
    );
    for (const task of activity.dailyTasks) {
      ensureSpace(doc, 20);
      wrapText(doc, `  → ${task}`, { fontSize: 8, indent: 8 });
    }
    doc.moveDown(0.3);
  }
}

function addMasterPertSummary(doc: PdfDoc) {
  const expected = calcPertExpectedDays(
    MASTER_PERT_SUMMARY.timelineOptimisticDays,
    MASTER_PERT_SUMMARY.timelineMostLikelyDays,
    MASTER_PERT_SUMMARY.timelinePessimisticDays
  );

  ensureSpace(doc, 80);
  doc.moveDown(0.5);
  doc.font("Helvetica-Bold");
  wrapText(doc, MASTER_PERT_SUMMARY.title, { fontSize: 11 });
  doc.font("Helvetica");
  wrapText(doc, `Total Cost: ${MASTER_PERT_SUMMARY.totalCostRange}`, { fontSize: 9 });
  wrapText(doc, `PERT Expected Timeline: ${expected} days`, { fontSize: 9 });
  wrapText(doc, `Critical Path: ${MASTER_PERT_SUMMARY.criticalPath}`, { fontSize: 9 });
  doc.moveDown(0.3);

  for (const row of MASTER_PERT_SUMMARY.systemSequence) {
    ensureSpace(doc, 16);
    wrapText(
      doc,
      `Sys ${row.system}: ${row.name} | ${row.days} days | ${row.cost}`,
      { fontSize: 8, color: GRAY }
    );
  }
  doc.moveDown(0.5);
}

function addRoadmapPert(doc: PdfDoc) {
  ensureSpace(doc, 60);
  doc.moveDown(0.5);
  doc.font("Helvetica-Bold");
  wrapText(doc, ROADMAP_PERT.title, { fontSize: 11 });
  doc.font("Helvetica");
  wrapText(
    doc,
    `Total: ${ROADMAP_PERT.costEstimateTotal} over ${ROADMAP_PERT.timelineDays} days`,
    { fontSize: 9 }
  );
  doc.moveDown(0.3);

  for (const phase of ROADMAP_PERT.phases) {
    ensureSpace(doc, 40);
    wrapText(doc, `${phase.days} — ${phase.focus} (${phase.cost})`, { fontSize: 9 });
    for (const highlight of phase.dailyHighlights) {
      ensureSpace(doc, 16);
      wrapText(doc, `  • ${highlight}`, { fontSize: 8, indent: 8 });
    }
    doc.moveDown(0.3);
  }
}

function addCoverPage(doc: PdfDoc, recipientName?: string) {
  doc.rect(0, 0, PAGE_WIDTH, 120).fill(BLACK);
  doc
    .fillColor("#FFFFFF")
    .fontSize(22)
    .text(BLUEPRINT_META.title, MARGIN, 35, { width: CONTENT_WIDTH, align: "center" });
  doc
    .fontSize(12)
    .text(BLUEPRINT_META.subtitle, MARGIN, 70, { width: CONTENT_WIDTH, align: "center" });

  doc.y = 160;
  doc.rect(MARGIN, doc.y, CONTENT_WIDTH, 50).fill(YELLOW);
  doc
    .fillColor(BLACK)
    .fontSize(11)
    .font("Helvetica-Bold")
    .text(
      "CONTRACTING & RENOVATION PROFESSIONALS BUILDING AFH & SENIOR CARE PROPERTIES",
      MARGIN + 10,
      doc.y + 10,
      { width: CONTENT_WIDTH - 20, align: "center" }
    );
  doc.font("Helvetica");

  doc.y = 240;
  if (recipientName) {
    doc
      .fontSize(14)
      .fillColor(BLACK)
      .text(`Prepared for: ${recipientName}`, MARGIN, doc.y, {
        width: CONTENT_WIDTH,
        align: "center",
      });
    doc.moveDown(1);
  }

  doc
    .fontSize(13)
    .fillColor(GRAY)
    .text(BLUEPRINT_META.version, MARGIN, doc.y, { width: CONTENT_WIDTH, align: "center" });
  doc.moveDown(0.5);
  doc.text(BLUEPRINT_META.company, { width: CONTENT_WIDTH, align: "center" });
  doc.moveDown(0.5);
  doc.text(BLUEPRINT_META.regions, { width: CONTENT_WIDTH, align: "center" });

  doc.moveDown(2);
  doc
    .fontSize(10)
    .fillColor(GRAY)
    .text(
      "Includes: Property Research • Zoning • Permits • Garage Conversions • WABO/DSHS Compliance • Licensing • Staffing • Marketing • Financials • AI Automation",
      MARGIN,
      doc.y,
      { width: CONTENT_WIDTH, align: "center" }
    );

  doc.moveDown(3);
  doc
    .fontSize(9)
    .fillColor(GRAY)
    .text(BLUEPRINT_META.disclaimer, MARGIN, doc.y, {
      width: CONTENT_WIDTH,
      align: "center",
    });

  doc.addPage();
  doc.y = MARGIN;
}

function addVendorListPdf(
  doc: PdfDoc,
  title: string,
  vendors: { rank: number; name: string; location: string; contact: string; specialty?: string; trade?: string }[]
) {
  ensureSpace(doc, 40);
  doc.font("Helvetica-Bold");
  wrapText(doc, title, { fontSize: 10 });
  doc.font("Helvetica");
  doc.moveDown(0.3);
  for (const v of vendors) {
    ensureSpace(doc, 28);
    const detail = v.specialty ?? v.trade ?? "";
    wrapText(
      doc,
      `${v.rank}. ${v.name} | ${v.location} | ${v.contact} | ${detail}`,
      { fontSize: 8 }
    );
  }
  doc.moveDown(0.4);
}

function addSystem3BuildGuide(doc: PdfDoc) {
  ensureSpace(doc, 60);
  doc.moveDown(0.5);
  doc.font("Helvetica-Bold");
  wrapText(doc, "Garage-to-Bedroom / ADU Conversion — Complete Build Guide", {
    fontSize: 11,
  });
  doc.font("Helvetica");

  wrapText(doc, SYSTEM3_MARKET_SURVEY.title, { fontSize: 10 });
  for (const p of SYSTEM3_MARKET_SURVEY.summary) {
    ensureSpace(doc, 30);
    wrapText(doc, p, { fontSize: 8, color: GRAY });
  }
  doc.moveDown(0.3);

  addVendorListPdf(doc, "Top 10 AFH/ADU Architects (Puget Sound)", TOP_10_ARCHITECTS);

  doc.font("Helvetica-Bold");
  wrapText(doc, "Build Phases", { fontSize: 10 });
  doc.font("Helvetica");
  for (const phase of SYSTEM3_BUILD_PHASES) {
    ensureSpace(doc, 30);
    wrapText(doc, phase.phase, { fontSize: 9 });
    for (const task of phase.tasks) {
      wrapText(doc, `  • ${task}`, { fontSize: 8, indent: 8 });
    }
  }
  doc.moveDown(0.4);

  doc.font("Helvetica-Bold");
  wrapText(doc, "Materials List (unit, qty, price, total)", { fontSize: 10 });
  doc.font("Helvetica");
  for (const m of CONVERSION_MATERIALS) {
    ensureSpace(doc, 18);
    const tLow = Math.round(m.qtyTypical * m.unitPriceLow);
    const tHigh = Math.round(m.qtyTypical * m.unitPriceHigh);
    wrapText(
      doc,
      `${m.item} | ${m.qtyTypical} ${m.unit} @ $${m.unitPriceLow}-$${m.unitPriceHigh} = $${tLow}-$${tHigh} | ${m.primarySources[0]}`,
      { fontSize: 7, color: GRAY }
    );
  }

  const totals = calcMaterialTotals();
  doc.moveDown(0.4);
  doc.font("Helvetica-Bold");
  wrapText(
    doc,
    `Materials: $${totals.materialsSubtotalLow.toLocaleString()} – $${totals.materialsSubtotalHigh.toLocaleString()} | Labor: $${totals.laborEstimateLow.toLocaleString()} – $${totals.laborEstimateHigh.toLocaleString()} | Permits: $${totals.permitFeesLow.toLocaleString()} – $${totals.permitFeesHigh.toLocaleString()}`,
    { fontSize: 9 }
  );
  wrapText(
    doc,
    `GRAND TOTAL (System 3): $${totals.grandTotalLow.toLocaleString()} – $${totals.grandTotalHigh.toLocaleString()}`,
    { fontSize: 10 }
  );
  doc.font("Helvetica");

  addVendorListPdf(
    doc,
    "Top 10 Local Material Distributors",
    TOP_10_LOCAL_DISTRIBUTORS
  );
  addVendorListPdf(
    doc,
    "Top 5 Nationwide Material Distributors",
    TOP_5_NATIONWIDE_DISTRIBUTORS
  );

  doc.font("Helvetica-Bold");
  wrapText(doc, "Labor Hiring — All Trades", { fontSize: 11 });
  doc.font("Helvetica");
  doc.moveDown(0.3);

  addVendorListPdf(doc, "Top GCs & Remodelers", TOP_GC_AND_REMODELERS);

  for (const row of LABOR_TRADES) {
    ensureSpace(doc, 22);
    wrapText(
      doc,
      `${row.category} | ${row.trade} | $${row.hourlyRateLow}-$${row.hourlyRateHigh}/hr | ${row.manHoursLow}-${row.manHoursHigh} hrs | Project $${row.projectCostLow}-$${row.projectCostHigh}`,
      { fontSize: 7, color: GRAY }
    );
  }

  const laborTotals = calcLaborTotals();
  doc.moveDown(0.3);
  doc.font("Helvetica-Bold");
  wrapText(
    doc,
    `TOTAL LABOR: ${laborTotals.totalManHoursLow}-${laborTotals.totalManHoursHigh} man-hrs | $${laborTotals.totalLaborCostLow.toLocaleString()}-$${laborTotals.totalLaborCostHigh.toLocaleString()}`,
    { fontSize: 9 }
  );
  doc.font("Helvetica");
}

function addScenarioAGuide(doc: PdfDoc) {
  ensureSpace(doc, 60);
  doc.addPage();
  doc.y = MARGIN;
  doc.font("Helvetica-Bold");
  wrapText(doc, SCENARIO_A_OVERVIEW.title, { fontSize: 12 });
  doc.font("Helvetica");
  wrapText(doc, SCENARIO_A_OVERVIEW.subtitle, { fontSize: 10, color: GRAY });
  doc.moveDown(0.4);
  for (const p of SCENARIO_A_OVERVIEW.summary) {
    ensureSpace(doc, 30);
    wrapText(doc, p, { fontSize: 8 });
  }
  doc.moveDown(0.4);
  doc.font("Helvetica-Bold");
  wrapText(doc, "GC Registration Steps", { fontSize: 10 });
  doc.font("Helvetica");
  for (const step of GC_REGISTRATION_STEPS) {
    ensureSpace(doc, 40);
    wrapText(
      doc,
      `Step ${step.step}: ${step.title} (${step.timeline}) $${step.costLow}-$${step.costHigh}`,
      { fontSize: 9 }
    );
    for (const t of step.tasks.slice(0, 4)) {
      wrapText(doc, `  • ${t}`, { fontSize: 7, indent: 8, color: GRAY });
    }
  }
  doc.moveDown(0.3);
  wrapText(
    doc,
    `Startup costs: $${GC_STARTUP_COSTS.totalLow.toLocaleString()}-$${GC_STARTUP_COSTS.totalHigh.toLocaleString()} | Timeline: ${GC_STARTUP_TIMELINE.typicalWeeksLow}-${GC_STARTUP_TIMELINE.typicalWeeksHigh} weeks`,
    { fontSize: 9 }
  );
  wrapText(doc, `L&I: ${SCENARIO_A_OVERVIEW.contact.lniPhone}`, { fontSize: 8, color: GRAY });
  doc.moveDown(0.3);
  for (const step of SCENARIO_A_NEXT_STEPS) {
    wrapText(doc, `→ ${step}`, { fontSize: 8 });
  }
}

function addTableOfContents(doc: PdfDoc) {
  doc.fontSize(16).fillColor(BLACK).font("Helvetica-Bold").text("Table of Contents", MARGIN);
  doc.font("Helvetica").moveDown(0.8);

  BLUEPRINT_SECTIONS.forEach((section, index) => {
    ensureSpace(doc, 20);
    doc.fontSize(10).fillColor(BLACK).text(`${index + 1}. ${section.title}`, MARGIN + 10);
    doc.moveDown(0.3);
  });

  doc.addPage();
  doc.y = MARGIN;
}

function addSections(doc: PdfDoc) {
  BLUEPRINT_SECTIONS.forEach((section, index) => {
    ensureSpace(doc, 80);

    doc
      .fontSize(14)
      .fillColor(BLACK)
      .font("Helvetica-Bold")
      .text(`${index + 1}. ${section.title}`, MARGIN);
    doc.font("Helvetica");

    if (section.subtitle) {
      doc.moveDown(0.3);
      doc.fontSize(11).fillColor(GRAY).text(section.subtitle, MARGIN);
    }

    doc.moveDown(0.6);

    for (const paragraph of section.paragraphs) {
      ensureSpace(doc, 40);
      wrapText(doc, paragraph, { fontSize: 10 });
      doc.moveDown(0.5);
    }

    if (section.bullets?.length) {
      doc.moveDown(0.3);
      addBulletList(doc, section.bullets);
    }

    if (section.checklist?.length) {
      addChecklist(doc, section.checklist);
    }

    if (section.title === "The 8-System Framework (Overview)") {
      addMasterPertSummary(doc);
    }

    const systemNum = getSystemNumberFromTitle(section.title);
    if (systemNum && SYSTEM_PERT_PLANS[systemNum]) {
      addPertPlan(doc, SYSTEM_PERT_PLANS[systemNum]);
    }

    if (section.title.startsWith("System 3 —")) {
      addSystem3BuildGuide(doc);
      addScenarioAGuide(doc);
    }

    if (section.title === "90-Day Launch Roadmap") {
      addRoadmapPert(doc);
    }

    doc.moveDown(1.2);
  });
}

function addPipelineDiagram(doc: PdfDoc) {
  ensureSpace(doc, 200);
  doc
    .fontSize(14)
    .fillColor(BLACK)
    .font("Helvetica-Bold")
    .text("Visual Pipeline Reference", MARGIN);
  doc.font("Helvetica").moveDown(0.6);

  const steps = [
    "Property Research",
    "Zoning Check",
    "Permit Applications",
    "Garage Conversion",
    "WABO / DSHS Compliance",
    "AFH Licensing",
    "Staffing & Placement",
    "Revenue & Scale",
  ];

  let boxY = doc.y;
  const boxX = MARGIN + 140;
  const boxW = 200;
  const boxH = 28;

  for (let i = 0; i < steps.length; i++) {
    ensureSpace(doc, boxH + 12);
    boxY = doc.y;

    const highlight = i === 0 || i === 3 || i === 5 || i === 7;
    doc
      .rect(boxX, boxY, boxW, boxH)
      .fillAndStroke(highlight ? YELLOW : "#FFFFFF", BLACK);

    doc
      .fontSize(9)
      .fillColor(BLACK)
      .text(steps[i], boxX, boxY + 9, { width: boxW, align: "center" });

    doc.y = boxY + boxH;

    if (i < steps.length - 1) {
      doc
        .moveTo(boxX + boxW / 2, doc.y)
        .lineTo(boxX + boxW / 2, doc.y + 10)
        .strokeColor(BLACK)
        .lineWidth(1)
        .stroke();
      doc.y += 10;
    }
  }

  doc.moveDown(2);
}

export async function generateBlueprintPdf(
  options: GenerateOptions = {}
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "LETTER",
      bufferPages: true,
      margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
      info: {
        Title: BLUEPRINT_META.title,
        Author: BLUEPRINT_META.company,
        Subject: "Washington State AFH Conversion Systems Guide",
        Keywords: "AFH, garage conversion, DSHS, WABO, Washington",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    addCoverPage(doc, options.recipientName);
    addTableOfContents(doc);
    addPipelineDiagram(doc);
    addSections(doc);

    const range = doc.bufferedPageRange();
    for (let i = range.start; i < range.start + range.count; i++) {
      doc.switchToPage(i);
      doc
        .fontSize(8)
        .fillColor(GRAY)
        .text(
          `${BLUEPRINT_META.company} | ${BLUEPRINT_META.title} | Page ${i - range.start + 1} of ${range.count}`,
          MARGIN,
          doc.page.height - 35,
          { width: CONTENT_WIDTH, align: "center" }
        );
    }

    doc.end();
  });
}
