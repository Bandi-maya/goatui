"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass social blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: team
   grid, logo cloud, FAQ list. Ink is theme-aware; visuals live in
   GlassSocialFamily.css. */

const TEAM = [
  { n: "Ananya Rao", r: "Design lead", i: "AR" },
  { n: "Vikram Shah", r: "Engineering", i: "VS" },
  { n: "Meera Iyer", r: "Motion", i: "MI" },
  { n: "Kiran Patel", r: "Docs", i: "KP" },
];

type Rect = { left: number; top: number; width: number; height: number };

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassTeamGrid() {
  const listRef = useRef<HTMLUListElement>(null);
  const measureRef = useRef<HTMLUListElement>(null);
  const [h, setH] = useState(150);
  const [rects, setRects] = useState<Rect[]>([]);
  useLayoutEffect(() => {
    const measure = () => {
      const m = measureRef.current;
      if (m) setH(m.offsetHeight);
      const ul = listRef.current;
      if (ul) {
        const br = ul.getBoundingClientRect();
        setRects(Array.from(ul.children).map((c) => {
          const r = (c as HTMLElement).getBoundingClientRect();
          return { left: r.left - br.left, top: r.top - br.top, width: r.width, height: r.height };
        }));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const draw = useCallback(({ glass4 }: any) => {
    rects.forEach((r) => {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, hw = r.width / 2, hh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, 18), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    });
  }, [rects]);
  const items = TEAM.map((m) => (
    <li className="gs-member" key={m.n}>
      <span className="gs-member-av" aria-hidden="true">{m.i}</span>
      <strong>{m.n}</strong>
      <span className="gs-member-role">{m.r}</span>
    </li>
  ));
  return (
    <GlassStage height={h} draw={draw} className="gs-stage" style={{ borderRadius: 18 }} ariaLabel="Team grid">
      <ul className="gs-team" role="list" ref={listRef}>{items}</ul>
      <ul className="gs-team gs-measure" ref={measureRef} aria-hidden="true">{items}</ul>
    </GlassStage>
  );
}

const LOGOS = ["Northwind", "Helios", "Framecast", "Orbital", "Lumen Co"];

export function GlassLogoCloud() {
  const draw = useCapPanel(18, 6);
  const measureRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(120);
  useLayoutEffect(() => {
    const measure = () => { const m = measureRef.current; if (m) setH(m.offsetHeight); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const content = (
    <>
      <span className="gs-logos-label">Trusted by teams at</span>
      <ul role="list">
        {LOGOS.map((l) => (
          <li key={l}><span className="gs-logo-dot" aria-hidden="true" />{l}</li>
        ))}
      </ul>
    </>
  );
  return (
    <GlassStage height={h} draw={draw} className="gs-stage" style={{ borderRadius: 18 }} ariaLabel="Logo cloud">
      <div className="gs-logos">{content}</div>
      <div className="gs-logos gs-measure" ref={measureRef} aria-hidden="true">{content}</div>
    </GlassStage>
  );
}

const FAQ = [
  { q: "Does it work with my existing theme?", a: "Yes. Every colour reads from hsl(var(--token)) variables, so your dark, light and named themes apply with no per-component work." },
  { q: "Any runtime dependencies?", a: "None. Each component is a self-contained TSX file plus a small CSS file you can read end to end." },
  { q: "Can I change the glass intensity?", a: "Blur, saturation and border alpha are plain CSS values at the top of each family stylesheet." },
];

export function GlassFAQ() {
  const [open, setOpen] = useState(0);
  const draw = useCapPanel(18, 6);
  const measureRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(220);
  useLayoutEffect(() => {
    const m = measureRef.current;
    if (m) setH(m.offsetHeight + 12);
    const onR = () => { const e2 = measureRef.current; if (e2) setH(e2.offsetHeight + 12); };
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, [open]);
  const items = (measure: boolean) => FAQ.map((f, i) => (
    <div className={"gs-faq-item" + (open === i ? " open" : "")} key={f.q}>
      <button
        type="button"
        className="gs-faq-head"
        aria-expanded={measure ? undefined : open === i}
        aria-controls={measure ? undefined : "gs-faq-b" + i}
        tabIndex={measure ? -1 : undefined}
        onClick={measure ? undefined : () => setOpen(open === i ? -1 : i)}
      >
        {f.q}
        <svg className="gs-faq-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      {open === i && (
        <div className="gs-faq-body" id={measure ? undefined : "gs-faq-b" + i} role={measure ? undefined : "region"}>
          <p>{f.a}</p>
        </div>
      )}
    </div>
  ));
  return (
    <GlassStage height={h} draw={draw} className="gs-stage gs-stage-faq" style={{ borderRadius: 18 }} ariaLabel="FAQ">
      <div className="gs-faq">{items(false)}</div>
      <div className="gs-faq gs-faq-measure" ref={measureRef} aria-hidden="true">{items(true)}</div>
    </GlassStage>
  );
}
