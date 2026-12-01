// Inline loop for "The junior with drive": comprehension scores in Anthropic's study of 52
// engineers learning a new library (Jan 2026), first with or without AI, then by how the AI
// group used it. The pattern groups were small (n = 2–7): an association, not a cause.
import type { CSSProperties } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { color, font } from "./theme";

export const DRIVE_FRAMES = 300;
export const DRIVE_POSTER_FRAME = 270;

const TRACK = 560;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

function Row({ label, value, fill, start, frame, dim = 0, approx = false }: { label: string; value: number; fill: string; start: number; frame: number; dim?: number; approx?: boolean }) {
  const grow = interpolate(frame, [start, start + 36], [0, 1], { ...clamp, easing: ease });
  const shown = interpolate(frame, [start - 6, start + 6], [0, 1], clamp);
  return (
    <div style={{ opacity: shown * (1 - dim * 0.6), display: "grid", gridTemplateColumns: "340px 1fr", alignItems: "center", height: 66 }}>
      <div style={{ fontFamily: font.sans, fontSize: 28, fontWeight: 500, color: color.charcoal }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: TRACK * (value / 100) * grow, height: 30, background: fill, borderRadius: 3 }} />
        <div style={{ fontFamily: font.sans, fontSize: 34, fontWeight: 600, color: fill, fontVariantNumeric: "tabular-nums" }}>
          {approx ? "~" : ""}
          {Math.round(value * grow)}%
        </div>
      </div>
    </div>
  );
}

const eyebrow: CSSProperties = {
  fontFamily: font.sans,
  fontSize: 18,
  fontWeight: 500,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: color.muted,
};

export function Drive() {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [118, 130], [0, 1], clamp);
  const dimFirst = interpolate(frame, [118, 140], [0, 1], clamp);
  const out = interpolate(frame, [276, 298], [1, 0], clamp);

  return (
    <AbsoluteFill style={{ background: color.paper, padding: "52px 96px" }}>
      <div style={{ fontFamily: font.serif, fontSize: 46, lineHeight: 1.1, color: color.green }}>
        How you use AI matters more than whether you do.
      </div>
      <div style={{ opacity: out, display: "flex", flexDirection: "column", gap: 12, marginTop: 56 }}>
        <div style={{ ...eyebrow, opacity: 1 - dimFirst * 0.6 }}>Comprehension quiz score</div>
        <Row label="Without AI" value={67} fill={color.olive} start={20} frame={frame} dim={dimFirst} />
        <Row label="With AI" value={50} fill={color.green} start={44} frame={frame} dim={dimFirst} />
        <div style={{ ...eyebrow, opacity: split, marginTop: 40 }}>Inside the AI group, by how they used it</div>
        <Row label="Generate, then ask why" value={86} fill={color.green} start={140} frame={frame} approx />
        <Row label="Delegate everything" value={39} fill={color.terracotta} start={170} frame={frame} approx />
      </div>
      <div style={{ position: "absolute", right: 40, bottom: 18, fontFamily: font.sans, fontSize: 16, color: color.muted }}>
        Source: Anthropic, 52 engineers learning a new library (Jan 2026). Usage groups were small.
      </div>
    </AbsoluteFill>
  );
}
