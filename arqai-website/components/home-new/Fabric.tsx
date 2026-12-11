import { fabric } from "./content";
import "./fabric.css";
import { Eyebrow, H2, SECTION, TextCta } from "./Sections";

// The four layers sit on a ring around the ArqAI core and are read clockwise:
// Workflow Intelligence (top) -> Governance Plane (right) -> Integration Layer
// (bottom) -> Operating Loop (left), which feeds back into the start.
const C = 260; // centre of the 520x520 drawing
const R = 168; // ring radius
const NODE_R = 46;

// Label placement per node: top and bottom labels sit outside the ring on
// one line; the side labels sit beside their node on two lines, clear of the
// arrows.
const POSITIONS = [
  { angle: -90, label: { x: C, y: C - R - NODE_R - 18, anchor: "middle" as const, lines: 1 } },
  { angle: 0, label: { x: C + R + NODE_R + 14, y: C - 4, anchor: "start" as const, lines: 2 } },
  { angle: 90, label: { x: C, y: C + R + NODE_R + 30, anchor: "middle" as const, lines: 1 } },
  { angle: 180, label: { x: C - R - NODE_R - 14, y: C - 4, anchor: "end" as const, lines: 2 } },
];

function pt(angleDeg: number, r = R) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
}

// Arc from one node to the next, clockwise, leaving room for the node circles.
function arc(fromDeg: number, toDeg: number) {
  const gap = 19; // degrees kept clear around each node
  const s = pt(fromDeg + gap);
  const e = pt(toDeg - gap);
  return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${R} ${R} 0 0 1 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
}

function FabricDiagram() {
  return (
    <svg
      viewBox="-80 0 680 560"
      className="mx-auto w-full max-w-[600px]"
      role="img"
      aria-label="The ArqAI Operating Fabric: Workflow Intelligence, Governance Plane, Integration Layer and Operating Loop, connected clockwise around the ArqAI core."
    >
      <defs>
        <radialGradient id="fab-core" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#24307a" />
          <stop offset="100%" stopColor="#0d1330" />
        </radialGradient>
        <marker id="fab-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#d0f438" />
        </marker>
      </defs>

      <g transform="translate(0 20)">
        {/* Outer guide rings */}
        <circle cx={C} cy={C} r={R + 62} fill="none" stroke="rgba(255,255,255,0.05)" />
        <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 6" />

        {/* Clockwise flow between the layers, with a light that runs along
            each arrow in turn: 01 -> 02 -> 03 -> 04 -> back to 01 */}
        {[0, 1, 2, 3].map((i) => {
          const d = arc(POSITIONS[i].angle, POSITIONS[(i + 1) % 4].angle === -90 ? 270 : POSITIONS[(i + 1) % 4].angle);
          return (
            <g key={i}>
              <path
                d={d}
                fill="none"
                stroke="#d0f438"
                strokeOpacity={i === 3 ? 0.55 : 0.85}
                strokeWidth={2}
                strokeDasharray={i === 3 ? "6 6" : undefined}
                markerEnd="url(#fab-arrow)"
                className="fab-arrow"
                style={{ animationDelay: `${i * 1}s` }}
              />
              <path
                d={d}
                pathLength={100}
                fill="none"
                stroke="#f4ffb0"
                strokeWidth={4}
                strokeLinecap="round"
                className="fab-comet"
                style={{ animationDelay: `${i * 1}s` }}
              />
            </g>
          );
        })}

        {/* Spokes from the core */}
        {POSITIONS.map((p) => {
          const a = pt(p.angle, 84);
          const b = pt(p.angle, R - NODE_R);
          return (
            <line key={p.angle} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(143,166,255,0.35)" strokeWidth={1.5} />
          );
        })}

        {/* Core */}
        <circle cx={C} cy={C} r={84} fill="url(#fab-core)" stroke="rgba(143,166,255,0.45)" />
        <circle cx={C} cy={C} r={96} fill="none" stroke="rgba(208,244,56,0.25)" />
        <image href="/img/arq-ai-logo-white.svg" x={C - 46} y={C - 30} width={92} height={36} />
        <text x={C} y={C + 30} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="11" letterSpacing="2.2" fontWeight="700">
          OPERATING FABRIC
        </text>

        {/* Layer nodes */}
        {fabric.layers.map((layer, i) => {
          const p = POSITIONS[i];
          const c = pt(p.angle);
          return (
            <g key={layer.no}>
              <circle cx={c.x} cy={c.y} r={NODE_R} fill="#0b1020" stroke="#d0f438" strokeWidth={1.5} />
              <text
                x={c.x}
                y={c.y + 9}
                textAnchor="middle"
                fill="#d0f438"
                fontSize="26"
                fontWeight="700"
                fontFamily='"Funnel Display", sans-serif'
              >
                {layer.no}
              </text>
              <text
                x={p.label.x}
                y={p.label.y}
                textAnchor={p.label.anchor}
                fill="#ffffff"
                fontSize="16"
                fontWeight="600"
                fontFamily='"Funnel Display", sans-serif'
              >
                {p.label.lines === 2 ? (
                  layer.title.split(" ").map((word, w) => (
                    <tspan key={word} x={p.label.x} dy={w === 0 ? 0 : 20}>
                      {word}
                    </tspan>
                  ))
                ) : (
                  layer.title
                )}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default function Fabric() {
  return (
    <section className="relative overflow-hidden bg-[#070b16] text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_75%_30%,rgba(40,80,220,0.22),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(208,244,56,0.07),transparent_70%)]"
        aria-hidden="true"
      />
      <div className={`relative ${SECTION}`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Eyebrow dark>{fabric.eyebrow}</Eyebrow>
            <h2 className={`${H2} mt-4 text-white`}>{fabric.heading}</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/70">{fabric.intro}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-white/70">{fabric.result}</p>
            <div className="mt-8">
              <TextCta href={fabric.cta.href} label={fabric.cta.label} dark />
            </div>
          </div>
          <FabricDiagram />
        </div>

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fabric.layers.map((layer) => (
            <li key={layer.no} className="rounded-[18px] border border-white/10 bg-white/[0.03] p-6">
              <span className="font-display text-[28px] font-semibold text-[#d0f438]">{layer.no}</span>
              <h3 className="mt-3 font-display text-[19px] font-semibold text-white">{layer.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{layer.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
