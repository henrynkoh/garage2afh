function FlowNode({
  label,
  x,
  y,
  width = 140,
  highlight = false,
}: {
  label: string;
  x: number;
  y: number;
  width?: number;
  highlight?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={44}
        rx={4}
        fill={highlight ? "#ffcc00" : "#ffffff"}
        stroke="#000"
        strokeWidth={2}
      />
      <text
        x={x + width / 2}
        y={y + 27}
        textAnchor="middle"
        fontSize={11}
        fontWeight={600}
        fill="#1a1a1a"
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  return (
    <g stroke="#333" strokeWidth={2} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon
        points={`${x2},${y2} ${x2 - (x2 > x1 ? 8 : -8)},${y2 - 5} ${x2 - (x2 > x1 ? 8 : -8)},${y2 + 5}`}
        fill="#333"
        transform={`rotate(${x2 > x1 ? 0 : 180}, ${midX}, ${midY})`}
      />
    </g>
  );
}

export function SystemsFlowchart() {
  return (
    <svg
      viewBox="0 0 420 560"
      className="h-auto w-full"
      role="img"
      aria-label="Garage2AFH Systems Blueprint flowchart showing the full AFH conversion pipeline from property research to revenue"
    >
      <rect width="420" height="560" fill="#fafafa" stroke="#000" strokeWidth={2} />
      <text x="210" y="32" textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1a1a1a">
        Garage2AFH Systems Blueprint
      </text>
      <text x="210" y="52" textAnchor="middle" fontSize={10} fill="#555">
        Full AFH Conversion Pipeline
      </text>

      <FlowNode label="Property Research" x={140} y={70} highlight />
      <Arrow x1={210} y1={114} x2={210} y2={134} />

      <FlowNode label="Zoning Check" x={140} y={134} />
      <Arrow x1={210} y1={178} x2={210} y2={198} />

      <FlowNode label="Permit Applications" x={125} y={198} width={170} />
      <Arrow x1={210} y1={242} x2={210} y2={262} />

      <FlowNode label="Garage Conversion" x={125} y={262} width={170} highlight />
      <text x="210" y="320" textAnchor="middle" fontSize={9} fill="#666">
        Egress • Alarms • Bathrooms • ADA
      </text>
      <Arrow x1={210} y1={306} x2={210} y2={334} />

      <FlowNode label="WABO / DSHS Compliance" x={110} y={334} width={200} />
      <Arrow x1={210} y1={378} x2={210} y2={398} />

      <FlowNode label="AFH Licensing" x={140} y={398} highlight />
      <Arrow x1={210} y1={442} x2={210} y2={462} />

      <FlowNode label="Staffing & Placement" x={125} y={462} width={170} />
      <Arrow x1={210} y1={506} x2={210} y2={526} />

      <FlowNode label="Revenue & Scale" x={140} y={526} highlight />
    </svg>
  );
}

export function ComplianceFlowchart() {
  return (
    <svg
      viewBox="0 0 420 560"
      className="h-auto w-full"
      role="img"
      aria-label="Licensing, permits, and renovation compliance flowchart for Washington State AFH conversions"
    >
      <rect width="420" height="560" fill="#fafafa" stroke="#000" strokeWidth={2} />
      <text x="210" y="32" textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1a1a1a">
        Licensing • Permits • Renovations
      </text>
      <text x="210" y="52" textAnchor="middle" fontSize={10} fill="#555">
        WA Compliance Detail Map
      </text>

      <FlowNode label="City Zoning Review" x={125} y={70} width={170} />
      <Arrow x1={210} y1={114} x2={210} y2={134} />

      <FlowNode label="Building Permits" x={140} y={134} highlight />
      <Arrow x1={210} y1={178} x2={210} y2={198} />

      <FlowNode label="Fire & Egress Plan" x={130} y={198} width={160} />
      <Arrow x1={210} y1={242} x2={210} y2={262} />

      <FlowNode label="DSHS AFH Application" x={110} y={262} width={200} highlight />
      <Arrow x1={210} y1={306} x2={210} y2={326} />

      <FlowNode label="WABO Inspection" x={140} y={326} />
      <Arrow x1={210} y1={370} x2={210} y2={390} />

      <FlowNode label="Staff Background Checks" x={110} y={390} width={200} />
      <Arrow x1={210} y1={434} x2={210} y2={454} />

      <FlowNode label="Marketing & Placements" x={115} y={454} width={190} highlight />
      <Arrow x1={210} y1={498} x2={210} y2={518} />

      <FlowNode label="AI Automation Workflows" x={105} y={518} width={210} highlight />
    </svg>
  );
}
