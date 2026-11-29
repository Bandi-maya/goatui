"use client";
// GOAT UI Glass Wi-Fi panel (own code). Real React on the shared black GlassStage:
// click the toggle (or Space/Enter) to switch Wi-Fi, click a network to join it.
// Lens recipes follow Bandi's reference lens: near-clear, edge refraction, bright rim, inner highlight.
import React, { useState } from "react";
import { GlassStage, useSpringRect } from "./liquid-glass";

const LENS = {
  tint: [255, 255, 255], tintMix: 0.05, frost: 1.5, frostMix: 0.04, et: 14, rimPow: 1.8, refrRim: 58, refrBase: 5,
  fresPow: 2.2, fresK: 0.22, sp1K: 1.1, sp2K: 0.7, bezelK: 1.25, innerGlowK: 0.34,
  rimT: 255, rimB: 160, rimL: 140, rimR: 150, rimW: 1.4, menK: -2, menD0: 2, menD1: 6,
  shadowK: 0.5, shadowDX: 0, shadowDY: 8, shadowBlur: 22,
};
const PANEL = { ...LENS, tint: [6, 7, 10], tintMix: 0.78, frostMix: 0.7, frost: 3, refrRim: 22, refrBase: 2, rimT: 150, rimB: 70, rimL: 60, rimR: 70, rimW: 1.0, sp1K: 0.35, sp2K: 0.25, innerGlowK: 0.12, bezelK: 0.9, shadowK: 0.35, shadowDY: 12, shadowBlur: 30 };
const TRACK_ON = { ...PANEL, tint: [56, 189, 248], tintMix: 0.55, frostMix: 0.3, refrRim: 14 };

const NETS = [
  { name: "Studio 5G", lock: true, bars: 4 },
  { name: "Lakeside Guest", lock: false, bars: 3 },
  { name: "GOAT Office", lock: true, bars: 3 },
  { name: "Cafe Free WiFi", lock: false, bars: 2 },
];

function Bars({ n }: { n: number }) {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 5 + 0.5} y={13 - (i + 1) * 3.2} width="3" height={(i + 1) * 3.2} rx="1" fill={i < n ? "#fff" : "rgba(255,255,255,0.28)"} />)}
    </svg>
  );
}

export function GlassWifiPanel() {
  const [on, setOn] = useState(true);
  const [sel, setSel] = useState(0);
  const [joining, setJoining] = useState<number | null>(null);
  const timer = React.useRef<any>(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const join = (i: number) => {
    if (!on) return;
    setSel(i); setJoining(i);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJoining(null), 1100);
  };
  const PW = 300, PAD = 16, HEAD = 44, ROW = 46, GAP = 4, SH = 12 + PAD + HEAD + 8 + NETS.length * (ROW + GAP) + PAD;
  const rowTop = (i: number) => PAD + HEAD + 8 + i * (ROW + GAP);
  const thumb = useSpringRect({ left: on ? 4 + 22 : 4, top: 3, width: 26, height: 26, id: "thumb" });
  const rowLens = useSpringRect(on ? { left: PAD - 6, top: rowTop(sel), width: PW - PAD * 2 + 12, height: ROW, id: "row" } : { left: PAD, top: rowTop(sel), width: 0, height: 0, id: "row" });
  const [press, setPress] = useState(false);
  return (
    <GlassStage height={SH + 24} ariaLabel="Wi-Fi panel" style={{ minHeight: SH + 24 }}
      draw={({ s, W, glass4, sdfRR }) => {
        const px = Math.round((W - PW) / 2), py = 12;
        glass4({ sdf: sdfRR(px + PW / 2, py + (SH - 12) / 2, PW / 2, (SH - 12) / 2, 22), x0: px - 40, y0: py - 40, x1: px + PW + 40, y1: py + SH + 40, ...PANEL });
        // toggle track + thumb lens (positions are relative to the track)
        const tx = px + PW - PAD - 54, ty = py + PAD + (HEAD - 32) / 2;
        glass4({ sdf: sdfRR(tx + 27, ty + 16, 27, 16, 16), x0: tx - 20, y0: ty - 20, x1: tx + 74, y1: ty + 52, ...(on ? TRACK_ON : PANEL), shadowK: 0.1 });
        const tw = thumb.width * (press ? 1.18 : 1), th = thumb.height * (press ? 1.06 : 1);
        const cx = tx + thumb.left + thumb.width / 2, cy = ty + thumb.top + thumb.height / 2;
        glass4({ sdf: sdfRR(cx, cy, tw / 2, th / 2, th / 2), x0: cx - tw / 2 - 16, y0: cy - th / 2 - 16, x1: cx + tw / 2 + 16, y1: cy + th / 2 + 16, ...LENS, et: 9 });
        if (rowLens.width > 4) {
          const rx = px + rowLens.left, ry = py + rowLens.top, rw = rowLens.width, rh = rowLens.height;
          glass4({ sdf: sdfRR(rx + rw / 2, ry + rh / 2, rw / 2, rh / 2, rh / 2), x0: rx - 16, y0: ry - 16, x1: rx + rw + 16, y1: ry + rh + 16, ...LENS, et: 12 });
        }
      }}>
      <div style={{ position: "absolute", left: "50%", top: 12, width: PW, marginLeft: -PW / 2, maxWidth: "100%", boxSizing: "border-box", padding: PAD, color: "#f5f7fa", fontFamily: "Mont, system-ui, sans-serif", fontSize: 14, fontWeight: 500 }}>
        <div style={{ height: HEAD, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 17, textShadow: "0 1px 6px rgba(0,0,0,.8)" }}>Wi-Fi</span>
          <button type="button" role="switch" aria-checked={on} aria-label="Wi-Fi"
            onClick={() => setOn((v) => !v)}
            onPointerDown={() => setPress(true)} onPointerUp={() => setPress(false)} onPointerLeave={() => setPress(false)}
            style={{ width: 54, height: 32, background: "transparent", border: 0, cursor: "pointer", outlineOffset: 3, borderRadius: 16 }} />
        </div>
        <div style={{ marginTop: 8, opacity: on ? 1 : 0.35, transition: "opacity 200ms ease-out", pointerEvents: on ? "auto" : "none" }}>
          {NETS.map((n, i) => (
            <button key={n.name} type="button" onClick={() => join(i)} aria-pressed={sel === i}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", height: ROW, marginBottom: GAP, padding: "0 14px", background: "transparent", border: 0, borderRadius: 23, color: "inherit", font: "inherit", cursor: "pointer", textAlign: "left", textShadow: "0 1px 6px rgba(0,0,0,.85)", transition: "transform 100ms ease-out" }}
              onPointerDown={(e) => (e.currentTarget.style.transform = "scale(.97)")} onPointerUp={(e) => (e.currentTarget.style.transform = "")} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
              <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.name}</span>
              <span style={{ fontSize: 12, color: "#7dd3fc", minWidth: 0 }}>{sel === i ? (joining === i ? "Joining…" : "Connected") : ""}</span>
              <Bars n={n.bars} />
            </button>
          ))}
        </div>
      </div>
    </GlassStage>
  );
}
