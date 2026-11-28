"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass navigation surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: search-with-results, pricing tier
   card, steps wizard. Panels are canvas glass; controls over the glass stay
   DOM. Theme-aware ink; responsive from the start. Panel heights come from
   hidden measure nodes (the measure rule must stay AFTER the overlay rule in
   the CSS file). */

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

/* ---------- search with results ---------- */

const RESULTS = [
  { name: "GlassCard", kind: "Component" },
  { name: "GlassModal", kind: "Component" },
  { name: "GlassToast", kind: "Component" },
  { name: "Glass Tabs", kind: "Block" },
];

function SearchBody({ q, matches, onQ, onClear, measure }: {
  q: string; matches: typeof RESULTS;
  onQ?: (v: string) => void; onClear?: () => void; measure?: boolean;
}) {
  return (
    <>
      <div className="gn3-search-bar">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="m11 11 3.5 3.5" /></svg>
        <input
          value={q}
          readOnly={measure}
          tabIndex={measure ? -1 : 0}
          onChange={(e) => onQ?.(e.target.value)}
          placeholder="Search components..."
          aria-label={measure ? undefined : "Search components"}
          aria-expanded={measure ? undefined : true}
          aria-controls={measure ? undefined : "gn3-results"}
        />
        {q && <button className="gn3-clear" aria-label={measure ? undefined : "Clear search"} onClick={onClear} tabIndex={measure ? -1 : 0}>&times;</button>}
      </div>
      {q && (
        <ul className="gn3-results" id={measure ? undefined : "gn3-results"} role={measure ? undefined : "listbox"} aria-label={measure ? undefined : "Results"} aria-hidden={measure || undefined}>
          {matches.length === 0 && <li className="gn3-none">No results for &ldquo;{q}&rdquo;</li>}
          {matches.map((r) => (
            <li key={r.name}>
              <button className="gn3-result" role={measure ? undefined : "option"} aria-selected={measure ? undefined : false} tabIndex={measure ? -1 : 0}>
                <strong>{r.name}</strong>
                <span>{r.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function GlassSearchResults() {
  const [q, setQ] = useState("glass");
  const matches = useMemo(
    () => RESULTS.filter((r) => r.name.toLowerCase().includes(q.toLowerCase())),
    [q]
  );
  const [mref, h] = useMeasuredHeight(190);
  const draw = useCallback(drawCap(13), []);
  return (
    <div className="gn3-search">
      <GlassStage height={h} draw={draw} ariaLabel="Search components" style={{ borderRadius: 13 }}>
        <div className="gn3-search-inner">
          <SearchBody q={q} matches={matches} onQ={setQ} onClear={() => setQ("")} />
        </div>
        <div className="gn3-search-inner gn3-measure" aria-hidden="true" ref={mref}>
          <SearchBody q={q} matches={matches} measure />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- pricing tier card ---------- */

const FEATURES = ["All 634 components", "18 themes", "Lifetime updates", "Priority support"];

function TierBody() {
  return (
    <>
      <h3>Pro</h3>
      <p className="gn3-tier-price"><strong>$49</strong><span>/ one time</span></p>
      <ul role="list">
        {FEATURES.map((f) => (
          <li key={f}>
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
            {f}
          </li>
        ))}
      </ul>
    </>
  );
}

export function GlassPricingCard() {
  const [mref, h] = useMeasuredHeight(250);
  const draw = useCallback(drawCap(22), []);
  return (
    <div className="gn3-tier-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Pro tier" style={{ borderRadius: 22 }}>
        <article className="gn3-tier">
          <TierBody />
          <button className="gn3-tier-btn">Get Pro</button>
        </article>
        <article className="gn3-tier gn3-measure" aria-hidden="true" ref={mref}>
          <TierBody />
          <span className="gn3-tier-btn" role="presentation">Get Pro</span>
        </article>
      </GlassStage>
      <span className="gn3-tier-badge">Popular</span>
    </div>
  );
}

/* ---------- steps wizard ---------- */

const STEPS = ["Account", "Theme", "Install", "Ship"];

function WizardBody({ step, onBack, onNext, measure }: { step: number; onBack?: () => void; onNext?: () => void; measure?: boolean }) {
  return (
    <>
      <ol className="gn3-steps" aria-label={measure ? undefined : "Progress"}>
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "now" : ""} aria-current={!measure && i === step ? "step" : undefined}>
            <span className="gn3-step-dot" aria-hidden="true">
              {i < step ? <svg viewBox="0 0 10 10" fill="none"><path d="M2 5.5 4 7.5 8 3" /></svg> : i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      <p className="gn3-wizard-note">Step {step + 1} of {STEPS.length}: pick a theme that fits your brand.</p>
      <div className="gn3-wizard-btns">
        <button className="gn3-btn ghost" disabled={step === 0} onClick={onBack} tabIndex={measure ? -1 : 0}>Back</button>
        <button className="gn3-btn" onClick={onNext} tabIndex={measure ? -1 : 0}>
          {step === STEPS.length - 1 ? "Finish" : "Continue"}
        </button>
      </div>
    </>
  );
}

export function GlassStepsWizard() {
  const [step, setStep] = useState(1);
  const [mref, h] = useMeasuredHeight(150);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gn3-wizard-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Setup steps" style={{ borderRadius: 20 }}>
        <div className="gn3-wizard">
          <WizardBody step={step} onBack={() => setStep((s) => s - 1)} onNext={() => setStep((s) => Math.min(s + 1, STEPS.length - 1))} />
        </div>
        <div className="gn3-wizard gn3-measure" aria-hidden="true" ref={mref}>
          <WizardBody step={step} measure />
        </div>
      </GlassStage>
    </div>
  );
}
