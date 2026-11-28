"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass messaging surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: toast stack, consent banner,
   search hero bar. Ink is theme-aware; responsive from the start. Panel
   heights come from hidden measure nodes (the measure rule must stay AFTER
   the overlay rule in the CSS file). */

let nextId = 100;

type Toast = { id: number; title: string; body: string };

/* Measure a hidden copy of the content and size the stage to it. */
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

function ToastBody({ t, onDismiss }: { t: Toast; onDismiss: (id: number) => void }) {
  return (
    <>
      <span className="gms-toast-ic" aria-hidden="true">
        <svg viewBox="0 0 14 14" fill="none"><path d="M3 7.5 6 10.5 11 4.5" /></svg>
      </span>
      <div>
        <strong>{t.title}</strong>
        <p>{t.body}</p>
      </div>
      <button className="gms-x" aria-label={"Dismiss " + t.title} onClick={() => onDismiss(t.id)} tabIndex={-1}>
        <svg viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3 3 9" /></svg>
      </button>
    </>
  );
}

function GlassToast({ t, onDismiss }: { t: Toast; onDismiss: (id: number) => void }) {
  const [mref, h] = useMeasuredHeight(64);
  const draw = useCallback(drawCap(16), []);
  return (
    <GlassStage height={h} draw={draw} ariaLabel={t.title} style={{ borderRadius: 16 }}>
      <div className="gms-toast">
        <ToastBody t={t} onDismiss={onDismiss} />
      </div>
      <div className="gms-toast gms-measure" aria-hidden="true" ref={mref}>
        <ToastBody t={t} onDismiss={onDismiss} />
      </div>
    </GlassStage>
  );
}

export function GlassToastStack() {
  const [toasts, setToasts] = useState<Toast[]>([
    { id: 1, title: "Component copied", body: "GlassModal.tsx is on your clipboard." },
    { id: 2, title: "Theme applied", body: "Warm dark is now your preview theme." },
  ]);
  const push = () =>
    setToasts((t) => [...t.slice(-2), { id: nextId++, title: "Saved", body: "Draft saved just now." }]);
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));
  return (
    <div className="gms-toast-demo">
      <button className="gms-btn" onClick={push}>Show toast</button>
      <div className="gms-toast-stack" role="status" aria-live="polite">
        {toasts.map((t) => (
          <GlassToast key={t.id} t={t} onDismiss={dismiss} />
        ))}
      </div>
    </div>
  );
}

function ConsentCopy({ onAccept, onDecline }: { onAccept: () => void; onDecline: () => void }) {
  return (
    <>
      <div className="gms-consent-copy">
        <strong>Cookies on GOAT UI</strong>
        <p>We use cookies for analytics and to remember your theme. Nothing leaves your account.</p>
      </div>
      <div className="gms-consent-actions">
        <button className="gms-btn ghost" onClick={onDecline} tabIndex={-1}>Essential only</button>
        <button className="gms-btn primary" onClick={onAccept} tabIndex={-1}>Accept all</button>
      </div>
    </>
  );
}

export function GlassConsentBanner() {
  const [state, setState] = useState<"open" | "accepted" | "declined">("open");
  const [mref, h] = useMeasuredHeight(84);
  const draw = useCallback(drawCap(20), []);
  if (state !== "open")
    return (
      <div className="gms-consent-done" role="status">
        <button className="gms-btn" onClick={() => setState("open")}>Reset banner</button>
        <span>Choice saved: {state === "accepted" ? "all cookies accepted" : "only essential cookies"}</span>
      </div>
    );
  return (
    <div role="dialog" aria-label="Cookie consent" aria-modal="false" className="gms-consent-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Cookie consent" style={{ borderRadius: 20 }}>
        <div className="gms-consent">
          <ConsentCopy onAccept={() => setState("accepted")} onDecline={() => setState("declined")} />
        </div>
        <div className="gms-consent gms-measure" aria-hidden="true" ref={mref}>
          <ConsentCopy onAccept={() => {}} onDecline={() => {}} />
        </div>
      </GlassStage>
    </div>
  );
}

export function GlassSearchHero() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, hh), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.strip });
  }, []);
  return (
    <div className="gms-hero-wrap">
      <GlassStage height={50} draw={draw} ariaLabel="Search components" style={{ borderRadius: 999 }}>
        <div className={"gms-hero" + (focused ? " focus" : "")}>
          <svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5" /><path d="m12 12 3.5 3.5" /></svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search 616 components..."
            aria-label="Search components"
          />
          <kbd>/</kbd>
          {q && (
            <button className="gms-hero-clear" aria-label="Clear search" onClick={() => setQ("")}>
              <svg viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3 3 9" /></svg>
            </button>
          )}
        </div>
      </GlassStage>
    </div>
  );
}
