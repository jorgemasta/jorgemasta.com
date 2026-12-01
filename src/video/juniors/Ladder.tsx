// Hero loop for "A junior was out for two weeks": the employment index of US software
// developers aged 22–25 against 41–49 (Stanford Canaries dashboard), drawn month by month.
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import data from "./stanford-software-developers.json";
import { color, font, HEIGHT, WIDTH } from "./theme";

export const LADDER_FRAMES = 240;
export const LADDER_POSTER_FRAME = 200;

const plot = { left: 96, right: WIDTH - 250, top: 200, bottom: HEIGHT - 92 };
const yMin = 75;
const yMax = 125;
const last = data.months.length - 1;
const x = (i: number) => plot.left + (i / last) * (plot.right - plot.left);
const y = (v: number) => plot.bottom - ((v - yMin) / (yMax - yMin)) * (plot.bottom - plot.top);
const chatGptIndex = data.months.indexOf("2022-11");

/** The series up to a fractional month, ending on an interpolated point. */
function partial(values: number[], progress: number) {
  const whole = Math.floor(progress);
  const points = values.slice(0, whole + 1).map((v, i) => [x(i), y(v)] as const);
  let value = values[whole];
  if (whole < last) {
    const t = progress - whole;
    value = values[whole] + (values[whole + 1] - values[whole]) * t;
    points.push([x(whole + t), y(value)]);
  }
  const d = points.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  const [hx, hy] = points[points.length - 1];
  return { d, hx, hy, value };
}

function Series({ values, progress, stroke, label }: { values: number[]; progress: number; stroke: string; label: string }) {
  const { d, hx, hy, value } = partial(values, progress);
  return (
    <g>
      <path d={d} fill="none" stroke={stroke} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={9} fill={stroke} />
      <text x={hx + 22} y={hy - 6} fontFamily={font.sans} fontSize={26} fontWeight={500} fill={stroke}>
        {label}
      </text>
      <text
        x={hx + 22}
        y={hy + 34}
        fontFamily={font.sans}
        fontSize={38}
        fontWeight={600}
        fill={stroke}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value.toFixed(1)}
      </text>
    </g>
  );
}

export function Ladder() {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [18, 165], [0, last], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  // Fade the lines out at the end so the last frame matches the first and the loop is seamless.
  const linesOpacity = interpolate(frame, [212, 236], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ticks = [80, 100, 120];
  const years = data.months.map((m, i) => [m, i] as const).filter(([m]) => m.endsWith("-01"));

  return (
    <AbsoluteFill style={{ background: color.paper }}>
      <div style={{ position: "absolute", left: plot.left, top: 56, right: 96 }}>
        <div
          style={{
            fontFamily: font.sans,
            fontSize: 20,
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: color.muted,
          }}
        >
          US software developers · employment, Nov 2022 = 100
        </div>
        <div style={{ fontFamily: font.serif, fontSize: 60, lineHeight: 1.1, color: color.green, marginTop: 12 }}>
          The ladder is breaking at the bottom.
        </div>
      </div>
      <svg width={WIDTH} height={HEIGHT} style={{ position: "absolute", inset: 0 }}>
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={plot.left}
              x2={plot.right}
              y1={y(t)}
              y2={y(t)}
              stroke={color.rule}
              strokeWidth={t === 100 ? 2 : 1}
              strokeDasharray={t === 100 ? "8 8" : undefined}
            />
            <text x={plot.left - 16} y={y(t) + 7} textAnchor="end" fontFamily={font.sans} fontSize={20} fill={color.muted}>
              {t}
            </text>
          </g>
        ))}
        {years.map(([m, i]) => (
          <text key={m} x={x(i)} y={plot.bottom + 40} textAnchor="middle" fontFamily={font.sans} fontSize={20} fill={color.muted}>
            {m.slice(0, 4)}
          </text>
        ))}
        <line x1={x(chatGptIndex)} x2={x(chatGptIndex)} y1={plot.top - 8} y2={plot.bottom} stroke={color.muted} strokeWidth={1.5} />
        <text x={x(chatGptIndex) + 10} y={plot.top + 12} fontFamily={font.sans} fontSize={20} fill={color.muted}>
          ChatGPT
        </text>
        <g opacity={linesOpacity}>
          <Series values={data.ages41to49} progress={progress} stroke={color.green} label="Ages 41–49" />
          <Series values={data.ages22to25} progress={progress} stroke={color.terracotta} label="Ages 22–25" />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 18,
          fontFamily: font.sans,
          fontSize: 16,
          color: color.muted,
        }}
      >
        Source: Stanford Digital Economy Lab, Canaries dashboard (Oct 2026)
      </div>
    </AbsoluteFill>
  );
}
