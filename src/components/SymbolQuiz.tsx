"use client";

import { useState } from "react";
import type { ReactNode } from "react";

const LINE = "#e7edf2";
const DIM = "#9fb0bd";
const ACCENT = "#ffb347";
const GOOD = "#2f9e6e";
const BAD = "#d9534f";

function Art({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <svg
      viewBox="0 0 300 170"
      role="img"
      aria-hidden="true"
      style={{ width: "100%", maxWidth: 300, height: "auto", display: "block", margin: "0 auto" }}
    >
      <line x1={90} y1={85} x2={264} y2={85} stroke={LINE} strokeWidth={2.5} />
      <line x1={90} y1={85} x2={44} y2={132} stroke={LINE} strokeWidth={2.5} />
      <polygon points="44,132 56.3,127.2 48.5,119.6" fill={LINE} />
      <g fill="none" stroke={ACCENT} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
      {extra}
    </svg>
  );
}

function Circle() {
  return (
    <circle cx={90} cy={85} r={12} fill="#10161d" stroke={LINE} strokeWidth={2.5} />
  );
}

function Flag() {
  return (
    <g fill="none" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round">
      <line x1={106} y1={85} x2={106} y2={47} />
      <polygon points="106,47 106,69 138,58" />
    </g>
  );
}

const FILLET_UP = "M150,85 L150,45 L190,85";
const FILLET_DOWN = "M150,85 L150,125 L190,85";
const V_GROOVE = "M142,45 L160,85 L178,45";
const BEVEL = "M152,45 L152,85 M152,45 L176,85";
const SQUARE = "M152,45 L152,85 M168,45 L168,85";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  art: ReactNode;
};

const QUESTIONS: Question[] = [
  {
    prompt: "Where must you put the weld?",
    options: ["Arrow side", "Other side", "Both sides", "No weld"],
    answer: 0,
    why: "The symbol sits above the reference line. That means weld on the arrow side, where the arrow points.",
    art: <Art><path d={FILLET_UP} /></Art>,
  },
  {
    prompt: "Now the symbol is below the line. Which side gets the weld?",
    options: ["Arrow side", "Other side", "Both sides", "No weld"],
    answer: 1,
    why: "A symbol below the reference line means weld on the other side of the joint.",
    art: <Art><path d={FILLET_DOWN} /></Art>,
  },
  {
    prompt: "What weld does this symbol show?",
    options: ["Fillet weld", "V groove", "Square groove", "Spot weld"],
    answer: 1,
    why: "Two sloping lines make a V. That is a V groove weld: both edges of the joint are bevelled.",
    art: <Art><path d={V_GROOVE} /></Art>,
  },
  {
    prompt: "Name this weld symbol.",
    options: ["U groove", "J groove", "Bevel groove", "Plug weld"],
    answer: 2,
    why: "One line is square and one line is sloped. That is a bevel groove: one edge bevelled, one edge square.",
    art: <Art><path d={BEVEL} /></Art>,
  },
  {
    prompt: "What is the size of this fillet weld?",
    options: ["8", "50", "75", "6"],
    answer: 0,
    why: "The size is the number to the left of the symbol. Here it is 8. The 50 (75) on the right is length and pitch.",
    art: (
      <Art
        extra={
          <>
            <text x={132} y={79} textAnchor="middle" fill={ACCENT} fontSize={20} fontWeight={700}>8</text>
            <text x={198} y={79} textAnchor="start" fill={ACCENT} fontSize={18} fontWeight={700}>50 (75)</text>
          </>
        }
      >
        <path d={FILLET_UP} />
      </Art>
    ),
  },
  {
    prompt: "What does the circle at the arrow joint mean?",
    options: ["Weld all around the joint", "Field weld on site", "Weld the other side", "Weld both sides"],
    answer: 0,
    why: "The circle at the arrow joint means weld all around the joint.",
    art: (
      <Art extra={<Circle />}>
        <path d={FILLET_UP} />
      </Art>
    ),
  },
  {
    prompt: "What does the flag on the line mean?",
    options: ["Field weld: do it on site", "Weld all around", "Weld both sides", "Weld the other side"],
    answer: 0,
    why: "The flag means field weld. Do the weld on site, not in the shop. The two lines here are a square groove.",
    art: (
      <Art extra={<Flag />}>
        <path d={SQUARE} />
      </Art>
    ),
  },
];

export default function SymbolQuiz() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const correct = QUESTIONS.reduce((n, q, i) => n + (picked[i] === q.answer ? 1 : 0), 0);
  const done = answered === QUESTIONS.length;

  function choose(qi: number, oi: number) {
    if (picked[qi] !== undefined) return;
    setPicked((prev) => ({ ...prev, [qi]: oi }));
  }

  return (
    <section className="block" style={{ marginTop: 28 }}>
      <h2>Practice quiz</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        Look at each picture and pick the best answer. {QUESTIONS.length} short questions. Tap an answer
        to check it.
      </p>

      <div style={{ display: "grid", gap: 14 }}>
        {QUESTIONS.map((q, qi) => {
          const choice = picked[qi];
          const isAnswered = choice !== undefined;
          const isRight = choice === q.answer;
          return (
            <div
              key={q.prompt}
              style={{
                border: "1px solid #24303a",
                borderRadius: 14,
                padding: "12px 12px 14px",
                background: "#0e1319",
              }}
            >
              <div style={{ display: "flex", gap: 10, alignItems: "baseline", marginBottom: 8 }}>
                <span style={{ color: ACCENT, fontWeight: 800 }}>{qi + 1}.</span>
                <strong style={{ color: LINE }}>{q.prompt}</strong>
              </div>

              <div
                style={{
                  background: "#10161d",
                  border: "1px solid #1c2630",
                  borderRadius: 10,
                  padding: "6px 8px",
                  marginBottom: 10,
                }}
              >
                {q.art}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: 8,
                }}
              >
                {q.options.map((opt, oi) => {
                  const selected = choice === oi;
                  const showRight = isAnswered && oi === q.answer;
                  const showWrong = selected && !isRight;
                  const border = showRight ? GOOD : showWrong ? BAD : "#2b3742";
                  const bg = showRight
                    ? "rgba(47, 158, 110, 0.18)"
                    : showWrong
                      ? "rgba(217, 83, 79, 0.16)"
                      : "#121922";
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(qi, oi)}
                      disabled={isAnswered}
                      aria-pressed={selected}
                      style={{
                        textAlign: "left",
                        padding: "9px 11px",
                        minHeight: 42,
                        borderRadius: 10,
                        border: `1px solid ${border}`,
                        background: bg,
                        color: LINE,
                        fontSize: "0.93rem",
                        fontWeight: 600,
                        cursor: isAnswered ? "default" : "pointer",
                        opacity: isAnswered && !showRight && !showWrong ? 0.65 : 1,
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p
                  role="status"
                  style={{
                    margin: "10px 0 0",
                    fontSize: "0.9rem",
                    lineHeight: 1.45,
                    color: "#d5dde2",
                  }}
                >
                  <strong style={{ color: isRight ? GOOD : BAD }}>
                    {isRight ? "Correct." : `Not quite. The answer is "${q.options[q.answer]}".`}
                  </strong>{" "}
                  {q.why}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          display: "flex",
          gap: 12,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <strong style={{ color: LINE }}>
          {done
            ? `You got ${correct} of ${QUESTIONS.length} right.`
            : `Score: ${correct} of ${QUESTIONS.length} so far (${answered} answered).`}
        </strong>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setPicked({})}
            style={{
              padding: "9px 14px",
              minHeight: 42,
              borderRadius: 10,
              border: "1px solid #2b3742",
              background: "#121922",
              color: LINE,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        )}
      </div>
    </section>
  );
}
