"use client";
import "./RangeFamily.css";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { VolumeLowIcon, VolumeHighIcon, VolumeMute01Icon } from "@hugeicons/core-free-icons";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** Pointer + keyboard handling for a horizontal or vertical track. Returns value from pointer position. */
function useTrack(min: number, max: number, step: number, vertical = false) {
  const ref = React.useRef<HTMLDivElement>(null);
  const snap = (v: number) => clamp(Math.round((v - min) / step) * step + min, min, max);
  const fromEvent = (e: { clientX: number; clientY: number }) => {
    const r = ref.current!.getBoundingClientRect();
    const t = vertical ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
    return snap(min + clamp(t, 0, 1) * (max - min));
  };
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return { ref, fromEvent, pct, snap };
}

function keyStep(e: React.KeyboardEvent, v: number, min: number, max: number, step: number) {
  const big = step * 5;
  const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
  if (!(e.key in map)) return null;
  e.preventDefault();
  return clamp(map[e.key], min, max);
}

/* v01 */
export function BubbleRange() {
  const [v, setV] = React.useState(40);
  const [drag, setDrag] = React.useState(false);
  const t = useTrack(0, 100, 1);
  return (
    <div className="rf">
      <div className="rf-head"><span className="rf-label">Brightness</span><span className="rf-num">{v}%</span></div>
      <div className="rf-track" ref={t.ref}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(true); setV(t.fromEvent(e)); }}
        onPointerMove={(e) => drag && setV(t.fromEvent(e))}
        onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
        <div className="rf-rail"><div className="rf-fill" style={{ width: `${t.pct(v)}%` }} /></div>
        <div className="rf-thumb-pos" style={{ left: `${t.pct(v)}%` }}>
          <button type="button" role="slider" aria-label="Brightness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="rf-thumb" data-drag={drag}
            onKeyDown={(e) => { const n = keyStep(e, v, 0, 100, 1); if (n !== null) setV(n); }}>
            <span className="rf-bubble" data-show={drag}>{v}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* v02 */
export function DualRange() {
  const MIN = 0, MAX = 500, STEP = 10;
  const [lo, setLo] = React.useState(120);
  const [hi, setHi] = React.useState(360);
  const [which, setWhich] = React.useState<"lo" | "hi" | null>(null);
  const t = useTrack(MIN, MAX, STEP);
  const move = (e: React.PointerEvent, w: "lo" | "hi") => {
    const v = t.fromEvent(e);
    if (w === "lo") setLo(Math.min(v, hi - STEP)); else setHi(Math.max(v, lo + STEP));
  };
  const nearest = (e: React.PointerEvent) => { const v = t.fromEvent(e); return Math.abs(v - lo) <= Math.abs(v - hi) ? "lo" : "hi"; };
  return (
    <div className="rf">
      <div className="rf-head"><span className="rf-label">Price range</span><span className="rf-num">${lo} to ${hi}</span></div>
      <div className="rf-track" ref={t.ref}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); const w = nearest(e); setWhich(w); move(e, w); }}
        onPointerMove={(e) => which && move(e, which)}
        onPointerUp={() => setWhich(null)} onPointerCancel={() => setWhich(null)}>
        <div className="rf-rail"><div className="rf-fill" style={{ left: `${t.pct(lo)}%`, width: `${t.pct(hi) - t.pct(lo)}%` }} /></div>
        {(["lo", "hi"] as const).map((w) => {
          const v = w === "lo" ? lo : hi;
          return (
            <div key={w} className="rf-thumb-pos" style={{ left: `${t.pct(v)}%` }}>
              <button type="button" role="slider" aria-label={w === "lo" ? "Minimum price" : "Maximum price"} aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={v}
                className="rf-thumb" data-drag={which === w}
                onKeyDown={(e) => { const n = keyStep(e, v, MIN, MAX, STEP); if (n === null) return; if (w === "lo") setLo(Math.min(n, hi - STEP)); else setHi(Math.max(n, lo + STEP)); }} />
            </div>
          );
        })}
      </div>
      <div className="rf-scale"><span>$0</span><span>$250</span><span>$500</span></div>
    </div>
  );
}

/* v03 */
export function SteppedRange() {
  const stops = ["Draft", "Review", "Staging", "Live"];
  const [i, setI] = React.useState(1);
  const [drag, setDrag] = React.useState(false);
  const t = useTrack(0, stops.length - 1, 1);
  return (
    <div className="rf">
      <div className="rf-head"><span className="rf-label">Release stage</span><span className="rf-num">{stops[i]}</span></div>
      <div className="rf-track" ref={t.ref}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(true); setI(t.fromEvent(e)); }}
        onPointerMove={(e) => drag && setI(t.fromEvent(e))}
        onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
        <div className="rf-rail"><div className="rf-fill" style={{ width: `${t.pct(i)}%` }} />
          {stops.map((s, k) => <span key={s} className="rf-tick" data-on={k <= i} style={{ left: `${t.pct(k)}%` }} />)}
        </div>
        <div className="rf-thumb-pos rf-snap" style={{ left: `${t.pct(i)}%` }}>
          <button type="button" role="slider" aria-label="Release stage" aria-valuemin={0} aria-valuemax={stops.length - 1} aria-valuenow={i} aria-valuetext={stops[i]} className="rf-thumb" data-drag={drag}
            onKeyDown={(e) => { const n = keyStep(e, i, 0, stops.length - 1, 1); if (n !== null) setI(n); }} />
        </div>
      </div>
      <div className="rf-stops">{stops.map((s, k) => <span key={s} data-on={k === i}>{s}</span>)}</div>
    </div>
  );
}

/* v04 */
export function VolumeRange() {
  const [v, setV] = React.useState(65);
  const [drag, setDrag] = React.useState(false);
  const t = useTrack(0, 100, 1);
  const icon = v === 0 ? VolumeMute01Icon : v < 50 ? VolumeLowIcon : VolumeHighIcon;
  return (
    <div className="rf rf-vol">
      <button type="button" className="rf-icon" aria-label={v === 0 ? "Unmute" : "Mute"} onClick={() => setV(v === 0 ? 65 : 0)}>
        <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />
      </button>
      <div className="rf-track" ref={t.ref}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(true); setV(t.fromEvent(e)); }}
        onPointerMove={(e) => drag && setV(t.fromEvent(e))}
        onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
        <div className="rf-rail rf-fat"><div className="rf-fill" style={{ width: `${t.pct(v)}%` }} /></div>
        <div className="rf-thumb-pos" style={{ left: `${t.pct(v)}%` }}>
          <button type="button" role="slider" aria-label="Volume" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="rf-thumb rf-thumb-bar" data-drag={drag}
            onKeyDown={(e) => { const n = keyStep(e, v, 0, 100, 1); if (n !== null) setV(n); }} />
        </div>
      </div>
      <span className="rf-num rf-vnum">{v}</span>
    </div>
  );
}

/* v05 */
export function VerticalEq() {
  const bands = [
    { k: "60", v: 55 }, { k: "250", v: 70 }, { k: "1k", v: 45 }, { k: "4k", v: 60 }, { k: "12k", v: 35 },
  ];
  const [vals, setVals] = React.useState(bands.map((b) => b.v));
  const [drag, setDrag] = React.useState<number | null>(null);
  const refs = React.useRef<(HTMLDivElement | null)[]>([]);
  const setFrom = (i: number, e: React.PointerEvent) => {
    const r = refs.current[i]!.getBoundingClientRect();
    const v = clamp(Math.round((1 - (e.clientY - r.top) / r.height) * 100), 0, 100);
    setVals((a) => a.map((x, j) => (j === i ? v : x)));
  };
  return (
    <div className="rf rf-eq">
      {bands.map((b, i) => (
        <div key={b.k} className="rf-col">
          <span className="rf-num rf-eqnum">{vals[i]}</span>
          <div className="rf-vtrack" ref={(el) => { refs.current[i] = el; }}
            onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(i); setFrom(i, e); }}
            onPointerMove={(e) => drag === i && setFrom(i, e)} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}>
            <div className="rf-vrail"><div className="rf-vfill" style={{ height: `${vals[i]}%` }} /></div>
            <div className="rf-vthumb-pos" style={{ bottom: `${vals[i]}%` }}>
              <button type="button" role="slider" aria-orientation="vertical" aria-label={`${b.k} Hz`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={vals[i]} className="rf-thumb" data-drag={drag === i}
                onKeyDown={(e) => { const n = keyStep(e, vals[i], 0, 100, 1); if (n !== null) setVals((a) => a.map((x, j) => (j === i ? n : x))); }} />
            </div>
          </div>
          <span className="rf-eqk">{b.k}</span>
        </div>
      ))}
    </div>
  );
}

export const RANGE_FAMILY = [
  { id: "v01", name: "BubbleRange", Component: BubbleRange },
  { id: "v02", name: "DualRange", Component: DualRange },
  { id: "v03", name: "SteppedRange", Component: SteppedRange },
  { id: "v04", name: "VolumeRange", Component: VolumeRange },
  { id: "v05", name: "VerticalEq", Component: VerticalEq },
] as const;
