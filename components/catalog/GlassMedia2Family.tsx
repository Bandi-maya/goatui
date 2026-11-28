"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass media surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: compare slider (the "glass" side
   is REAL glass), audio player row, stat delta cards. Controls over the
   glass stay DOM. Theme-aware ink; responsive from the start. Panel heights
   come from hidden measure nodes (the measure rule must stay AFTER the
   overlay rule in the CSS file). */

function useMeasuredHeight(fallback: number): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const next = el.offsetHeight || fallback;
      setH((prev) => (prev === next ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, h];
}

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- image compare slider (flat DOM vs REAL glass) ---------- */

export function GlassCompareSlider() {
  const [pos, setPos] = useState(55);
  const draw = useCallback(drawCap(18), []);
  return (
    <div className="gm2-compare">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 18 }}>
        <div className="gm2-pane gm2-after" aria-hidden="true">
          <span>Glass</span>
        </div>
      </GlassStage>
      <div className="gm2-pane gm2-before" style={{ width: pos + "%" }} aria-hidden="true">
        <span>Flat</span>
      </div>
      <span className="gm2-handle" style={{ left: pos + "%" }} aria-hidden="true" />
      <input
        className="gm2-range"
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label="Compare flat and glass styles"
        onChange={(e) => setPos(Number(e.target.value))}
      />
    </div>
  );
}

/* ---------- audio player row ---------- */

function AudioBody({ playing, onToggle, bars, measure }: { playing: boolean; onToggle?: () => void; bars: number[]; measure?: boolean }) {
  return (
    <>
      <button
        className="gm2-audio-play"
        aria-label={measure ? undefined : playing ? "Pause Recipe walkthrough" : "Play Recipe walkthrough"}
        aria-pressed={measure ? undefined : playing}
        onClick={onToggle}
        tabIndex={measure ? -1 : 0}
      >
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          {playing ? <path d="M4 3v8M10 3v8" /> : <path d="M4 2.5 11 7l-7 4.5z" fill="currentColor" stroke="none" />}
        </svg>
      </button>
      <div className="gm2-audio-mid">
        <strong>Recipe walkthrough.mp3</strong>
        <div className={"gm2-bars" + (playing ? " live" : "")} aria-hidden="true">
          {bars.map((h, i) => (
            <span key={i} style={{ height: h + "px", animationDelay: i * 90 + "ms" }} />
          ))}
        </div>
      </div>
      <span className="gm2-audio-time">2:41</span>
    </>
  );
}

export function GlassAudioRow() {
  const [playing, setPlaying] = useState(false);
  const bars = [10, 16, 8, 14, 18, 12, 9, 15, 11, 17, 7, 13];
  const [mref, h] = useMeasuredHeight(62);
  const draw = useCallback(drawCap(15), []);
  return (
    <div className="gm2-audio-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Audio player" style={{ borderRadius: 15 }}>
        <div className="gm2-audio">
          <AudioBody playing={playing} onToggle={() => setPlaying((p) => !p)} bars={bars} />
        </div>
        <div className="gm2-audio gm2-measure" aria-hidden="true" ref={mref}>
          <AudioBody playing={playing} bars={bars} measure />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- stat delta cards ---------- */

const STATS = [
  { label: "Components", value: "104", delta: "+9 this week", up: true },
  { label: "Families", value: "33", delta: "+3 this week", up: true },
  { label: "Bundle size", value: "41 kB", delta: "-2 kB", up: true },
];

function StatBody({ s }: { s: (typeof STATS)[number] }) {
  return (
    <>
      <dt>{s.label}</dt>
      <dd className="gm2-stat-value">{s.value}</dd>
      <dd className="gm2-stat-delta">
        <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M5 8V2M2.5 4.5 5 2l2.5 2.5" /></svg>
        {s.delta}
      </dd>
    </>
  );
}

function StatCard({ s }: { s: (typeof STATS)[number] }) {
  const [mref, h] = useMeasuredHeight(92);
  const draw = useCallback(drawCap(16), []);
  return (
    <GlassStage height={h} draw={draw} ariaLabel={s.label + ": " + s.value} style={{ borderRadius: 16 }}>
      <div className="gm2-stat">
        <StatBody s={s} />
      </div>
      <div className="gm2-stat gm2-measure" aria-hidden="true" ref={mref}>
        <StatBody s={s} />
      </div>
    </GlassStage>
  );
}

export function GlassStatDelta() {
  return (
    <dl className="gm2-stats">
      {STATS.map((s) => (
        <StatCard key={s.label} s={s} />
      ))}
    </dl>
  );
}
