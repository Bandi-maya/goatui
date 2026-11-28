"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass navigation blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: sidebar
   nav, breadcrumb, stepper. Ink is theme-aware; responsive from the start
   (tighter padding and type under 480px). Visuals live in
   GlassNav2Family.css. NOTE: the sidebar logo class is .gn2-side-logo, not
   .gn2-logo - GlassNavFamily already owns .gn2-logo (latent collision). */

const NAV = [
  { id: "dash", label: "Dashboard", ic: "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z" },
  { id: "comp", label: "Components", ic: "M3 3h7v7H3zM10 10h4v4h-4zM13 3h1v1h-1zM3 13h1v1H3z", badge: "44" },
  { id: "themes", label: "Themes", ic: "M8 2a6 6 0 1 0 0 12c1.5 0 2-1 1.2-2-.8-1.1 0-2.5 1.4-2.5H12a3 3 0 0 0 3-3c0-2.5-3.1-4.5-7-4.5Z" },
  { id: "settings", label: "Settings", ic: "M8 5.5A2.5 2.5 0 1 0 8 10.5 2.5 2.5 0 0 0 8 5.5ZM13 8a5 5 0 0 0-.1-1l1.6-1.2-1.4-2.4-1.9.7a5 5 0 0 0-1.7-1L9 1H7l-.5 2.1a5 5 0 0 0-1.7 1l-1.9-.7L1.5 5.8 3.1 7a5 5 0 0 0 0 2l-1.6 1.2 1.4 2.4 1.9-.7a5 5 0 0 0 1.7 1L7 15h2l.5-2.1a5 5 0 0 0 1.7-1l1.9.7 1.4-2.4L12.9 9a5 5 0 0 0 .1-1Z" },
];

type Rect = { left: number; top: number; width: number; height: number };

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassSidebarNav() {
  const [active, setActive] = useState("comp");
  const listRef = useRef<HTMLUListElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });

  const measure = useCallback(() => {
    const ul = listRef.current;
    const el = ul?.querySelector<HTMLElement>(".gn2-item.on");
    if (el && ul) {
      const er = el.getBoundingClientRect(), br = ul.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
  }, [active]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 20), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (ind.width > 0) {
      const ul = listRef.current;
      const br = ul?.getBoundingClientRect();
      const stage = ul?.closest("[data-stage]")?.getBoundingClientRect();
      const ox = br && stage ? br.left - stage.left : 0, oy = br && stage ? br.top - stage.top : 0;
      const icx = ox + ind.left + ind.width / 2, icy = oy + ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, ihh), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={244} draw={draw} className="gn2-stage-side" style={{ borderRadius: 20 }} ariaLabel="Sidebar navigation">
      <nav className="gn2-side" aria-label="Sidebar" data-stage>
        <div className="gn2-side-head">
          <img className="gn2-side-logo" src="/goat-red/assets/goat-logo.png" alt="" aria-hidden="true" />
          <strong>GOAT UI</strong>
        </div>
        <ul role="list" ref={listRef}>
          {NAV.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className={"gn2-item" + (active === n.id ? " on" : "")}
                aria-current={active === n.id ? "page" : undefined}
                onClick={() => setActive(n.id)}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={n.ic} /></svg>
                {n.label}
                {n.badge && <span className="gn2-badge">{n.badge}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </GlassStage>
  );
}

export function GlassBreadcrumb() {
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 4, hh = H / 2 - 4;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, hh), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
  }, []);
  const olRef = useRef<HTMLOListElement>(null);
  const [w, setW] = useState(300);
  useLayoutEffect(() => {
    const measure = () => { const el = olRef.current; if (el) setW(Math.ceil(el.offsetWidth) + 32); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return (
    <GlassStage height={42} draw={draw} className="gn2-stage-crumbs" style={{ borderRadius: 999, width: w }} ariaLabel="Breadcrumb">
      <nav className="gn2-crumbs" aria-label="Breadcrumb">
        <ol ref={olRef}>
          <li><a href="#" onClick={(e) => e.preventDefault()}>Catalog</a></li>
          <li><a href="#" onClick={(e) => e.preventDefault()}>Liquid glass</a></li>
          <li><span aria-current="page">GlassModal</span></li>
        </ol>
      </nav>
    </GlassStage>
  );
}

const STEPS = ["Copy file", "Add to registry", "Verify themes", "Ship"];

export function GlassStepper({ initial = 1 }: { initial?: number }) {
  const [step, setStep] = useState(initial);
  const draw = useCapPanel(18, 6);
  return (
    <GlassStage height={150} draw={draw} className="gn2-stage-steps" style={{ borderRadius: 18 }} ariaLabel="Progress stepper">
      <div className="gn2-steps-wrap">
        <ol className="gn2-steps" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className={"gn2-step" + (i < step ? " done" : i === step ? " now" : "")}
              aria-current={i === step ? "step" : undefined}
            >
              <span className="gn2-step-dot">
                {i < step ? <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5 5 9l4.5-5" /></svg> : i + 1}
              </span>
              <span className="gn2-step-label">{s}</span>
              {i < STEPS.length - 1 && <span className="gn2-step-line" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className="gn2-steps-ctl">
          <button type="button" className="gn2-mini" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
          <button type="button" className="gn2-mini primary" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>Next</button>
        </div>
      </div>
    </GlassStage>
  );
}
