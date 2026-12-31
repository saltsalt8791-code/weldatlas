import type { ReactNode } from "react";

const LINE = "#e7edf2";
const DIM = "#9fb0bd";
const ACCENT = "#ff7a18";
const ACCENT_2 = "#ffb347";
const PLATE = "#2d3742";

function Label({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={LINE} fontSize={19} fontWeight={600}>
      {children}
    </text>
  );
}

function Leader({ d }: { d: string }) {
  return (
    <path d={d} fill="none" stroke={DIM} strokeWidth={1.8} strokeDasharray="5 5" />
  );
}

function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={4} fill={ACCENT_2} />;
}

const FIGURES: Record<string, { caption: string; body: ReactNode }> = {
  "butt-weld-parts": {
    caption:
      "Cross-section of a single-V butt weld. The orange area is weld metal. The darker band beside the weld is the heat-affected zone (HAZ).",
    body: (
      <svg viewBox="0 0 520 430" role="img" aria-label="Parts of a butt weld, labelled cross-section" style={{ width: "100%", height: "auto", display: "block" }}>
        {/* base plates */}
        <polygon points="40,180 200,180 260,242 260,250 40,250" fill={PLATE} stroke="#8ea1b1" strokeWidth={1.5} />
        <polygon points="320,180 480,180 480,250 260,250 260,242" fill={PLATE} stroke="#8ea1b1" strokeWidth={1.5} />
        {/* heat-affected zone */}
        <polygon points="200,180 260,242 260,250 240,250 180,190" fill="#6e4a22" opacity={0.85} />
        <polygon points="320,180 260,242 260,250 280,250 340,190" fill="#6e4a22" opacity={0.85} />
        {/* weld metal */}
        <path d="M200,180 Q260,122 320,180 L260,242 Z" fill={ACCENT} stroke={ACCENT_2} strokeWidth={2} />
        {/* leaders */}
        <Leader d="M280,60 L287,150" />
        <Dot x={288} y={154} />
        <Leader d="M168,114 L224,160" />
        <Dot x={227} y={162} />
        <Leader d="M104,162 L196,179" />
        <Dot x={198} y={180} />
        <Leader d="M420,156 L324,179" />
        <Dot x={322} y={180} />
        <Leader d="M118,292 L138,252" />
        <Dot x={140} y={250} />
        <Leader d="M374,300 L296,238" />
        <Dot x={294} y={236} />
        <Leader d="M260,358 L260,256" />
        <Dot x={260} y={248} />
        {/* labels */}
        <Label x={268} y={48}>Reinforcement (crown)</Label>
        <Label x={146} y={106}>Face</Label>
        <Label x={84} y={154}>Toe</Label>
        <Label x={436} y={148}>Toe</Label>
        <Label x={100} y={308}>Base metal</Label>
        <Label x={410} y={316}>Heat-affected zone</Label>
        <Label x={260} y={378}>Root</Label>
      </svg>
    ),
  },
  "fillet-weld-parts": {
    caption:
      "Cross-section of a T-joint with a fillet weld on the right side. Leg is the size along each plate. Throat is the shortest distance from the root to the face.",
    body: (
      <svg viewBox="0 0 520 430" role="img" aria-label="Parts of a fillet weld, labelled cross-section" style={{ width: "100%", height: "auto", display: "block" }}>
        {/* plates */}
        <rect x={200} y={50} width={34} height={220} fill={PLATE} stroke="#8ea1b1" strokeWidth={1.5} />
        <rect x={40} y={270} width={440} height={52} fill={PLATE} stroke="#8ea1b1" strokeWidth={1.5} />
        {/* fillet weld */}
        <path d="M234,178 Q292,214 326,270 L234,270 Z" fill={ACCENT} stroke={ACCENT_2} strokeWidth={2} />
        {/* throat line */}
        <path d="M234,270 L280,224" fill="none" stroke="#ffe0b0" strokeWidth={2.2} strokeDasharray="6 4" />
        {/* leg dimension */}
        <path d="M238,298 L324,298 M238,291 L238,305 M324,291 L324,305" fill="none" stroke={ACCENT_2} strokeWidth={2} />
        {/* leaders */}
        <Leader d="M332,148 L242,179" />
        <Dot x={236} y={179} />
        <Leader d="M366,200 L288,218" />
        <Dot x={286} y={219} />
        <Leader d="M370,258 L326,269" />
        <Dot x={324} y={270} />
        <Leader d="M136,244 L254,246" />
        <Dot x={257} y={246} />
        <Leader d="M166,354 L232,274" />
        <Dot x={234} y={271} />
        <Leader d="M126,124 L198,152" />
        <Dot x={201} y={153} />
        {/* labels */}
        <Label x={352} y={140}>Toe</Label>
        <Label x={390} y={194}>Face</Label>
        <Label x={392} y={252}>Toe</Label>
        <Label x={98} y={238}>Throat</Label>
        <Label x={120} y={368}>Root</Label>
        <Label x={100} y={116}>Base metal</Label>
        <Label x={281} y={322}>Leg (size)</Label>
      </svg>
    ),
  },
  "symbol-anatomy": {
    caption:
      "The parts of a weld symbol. The arrow points to the joint. The symbol sits on the reference line. The tail holds the process or notes, such as GTAW or TIG.",
    body: (
      <svg viewBox="0 0 560 440" role="img" aria-label="Parts of a weld symbol on a reference line" style={{ width: "100%", height: "auto", display: "block" }}>
        {/* reference line and arrow */}
        <line x1={170} y1={210} x2={450} y2={210} stroke={LINE} strokeWidth={2.5} />
        <line x1={170} y1={210} x2={84} y2={300} stroke={LINE} strokeWidth={2.5} />
        <polygon points="84,300 100.2,294.6 90.8,285.2" fill={LINE} />
        {/* all-around circle */}
        <circle cx={170} cy={210} r={14} fill="none" stroke={LINE} strokeWidth={2.5} />
        {/* field flag */}
        <line x1={186} y1={210} x2={186} y2={166} stroke={LINE} strokeWidth={2.5} />
        <polygon points="186,166 186,190 222,178" fill="none" stroke={LINE} strokeWidth={2.5} />
        {/* fillet symbol */}
        <path d="M260,210 L260,162 L306,210" fill="none" stroke={ACCENT_2} strokeWidth={3} />
        {/* size and length text */}
        <text x={234} y={202} textAnchor="middle" fill={ACCENT_2} fontSize={22} fontWeight={700}>6</text>
        <text x={322} y={202} textAnchor="start" fill={ACCENT_2} fontSize={22} fontWeight={700}>50 (75)</text>
        {/* tail */}
        <line x1={450} y1={210} x2={498} y2={186} stroke={LINE} strokeWidth={2.5} />
        <line x1={450} y1={210} x2={498} y2={234} stroke={LINE} strokeWidth={2.5} />
        {/* leaders */}
        <Leader d="M288,64 L198,172" />
        <Dot x={194} y={176} />
        <Leader d="M396,106 L292,166" />
        <Dot x={288} y={168} />
        <Leader d="M414,164 L380,182" />
        <Dot x={376} y={183} />
        <Leader d="M216,164 L232,184" />
        <Leader d="M136,332 L162,228" />
        <Dot x={167} y={224} />
        <Leader d="M322,244 L308,216" />
        <Dot x={306} y={213} />
        <Leader d="M448,300 L476,232" />
        <Dot x={480} y={228} />
        {/* labels */}
        <Label x={300} y={52}>Field weld (flag)</Label>
        <Label x={420} y={96}>Fillet weld symbol</Label>
        <Label x={442} y={152}>Length and pitch</Label>
        <Label x={208} y={154} anchor="end">Size</Label>
        <Label x={96} y={344} anchor="start">All-around circle</Label>
        <Label x={22} y={388} anchor="start">Arrow points to the joint</Label>
        <Label x={330} y={264}>Reference line</Label>
        <Label x={444} y={312}>Tail: process or notes</Label>
      </svg>
    ),
  },
};

type SymbolCard = { name: string; note: string; icon: ReactNode };

function SymbolIcon({ children }: { children: ReactNode }) {
  return (
    <svg width={76} height={56} viewBox="0 0 120 88" aria-hidden="true" style={{ flex: "0 0 auto" }}>
      <line x1={8} y1={58} x2={112} y2={58} stroke={LINE} strokeWidth={2.5} />
      <g fill="none" stroke={ACCENT_2} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

const SYMBOLS: SymbolCard[] = [
  {
    name: "Fillet weld",
    note: "Corner or T-joint. Triangle. Size is the leg.",
    icon: <path d="M42,58 L42,22 L82,58" />,
  },
  {
    name: "Square groove",
    note: "Both edges square, with a small gap.",
    icon: <path d="M52,22 L52,58 M68,22 L68,58" />,
  },
  {
    name: "V groove",
    note: "Both edges bevelled. Common on plate.",
    icon: <path d="M42,20 L60,58 L78,20" />,
  },
  {
    name: "Bevel groove",
    note: "One edge bevelled, one edge square.",
    icon: <path d="M50,20 L50,58 M50,20 L74,58" />,
  },
  {
    name: "U groove",
    note: "Curved groove, used on thicker metal.",
    icon: <path d="M42,20 L42,32 Q42,48 60,48 Q78,48 78,32 L78,20" />,
  },
  {
    name: "J groove",
    note: "One side curved, one side square.",
    icon: <path d="M46,20 L46,46 Q46,50 52,50 L62,50 Q74,50 74,38 L74,20" />,
  },
  {
    name: "Plug weld",
    note: "Round hole filled with weld metal.",
    icon: <rect x={46} y={26} width={28} height={32} />,
  },
  {
    name: "Spot weld",
    note: "One round spot between two sheets.",
    icon: <circle cx={60} cy={32} r={12} />,
  },
];

const FIGURES_EXTRA: Record<string, { caption: string; body: ReactNode }> = {
  "symbol-chart": {
    caption:
      "Common weld symbols. The line under each symbol is the reference line. A symbol above the line means weld on the arrow side; below the line means weld on the other side.",
    body: (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 10,
        }}
      >
        {SYMBOLS.map((s) => (
          <div
            key={s.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 10px",
              border: "1px solid #24303a",
              borderRadius: 10,
              background: "#10161d",
            }}
          >
            <SymbolIcon>{s.icon}</SymbolIcon>
            <div>
              <div style={{ color: LINE, fontWeight: 700, fontSize: "0.92rem" }}>{s.name}</div>
              <div style={{ color: DIM, fontSize: "0.8rem", lineHeight: 1.35 }}>{s.note}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
};

export default function GuideFigure({ id }: { id: string }) {
  const fig = FIGURES[id] ?? FIGURES_EXTRA[id];
  if (!fig) return null;
  return (
    <figure
      style={{
        margin: "18px 0 22px",
        padding: "14px 14px 10px",
        border: "1px solid #24303a",
        borderRadius: 14,
        background: "#0e1319",
      }}
    >
      {fig.body}
      <figcaption style={{ marginTop: 8, color: DIM, fontSize: "0.86rem", lineHeight: 1.45 }}>
        {fig.caption}
      </figcaption>
    </figure>
  );
}
