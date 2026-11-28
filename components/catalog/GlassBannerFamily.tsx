"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass messaging surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: banner, accordion v2, code block
   with copy. Ink is theme-aware; responsive from the start. Panel heights
   come from hidden measure nodes (the measure rule must stay AFTER the
   overlay rule in the CSS file). */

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

function BannerContent({ onDismiss, measure }: { onDismiss?: () => void; measure?: boolean }) {
  return (
    <>
      <svg className="gba-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="7" />
        <path d="M8 5v3.5" />
        <circle cx="8" cy="11" r=".9" fill="currentColor" stroke="none" />
      </svg>
      <p className="gba-text">
        <strong>New.</strong> 95 liquid-glass components just shipped to the catalog.
      </p>
      <a className="gba-link" href="#" onClick={(e) => e.preventDefault()} tabIndex={measure ? -1 : 0}>
        Browse
        <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
      </a>
      <button className="gba-x" aria-label="Dismiss banner" onClick={onDismiss} tabIndex={measure ? -1 : 0}>
        <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
      </button>
    </>
  );
}

export function GlassBanner() {
  const [show, setShow] = useState(true);
  const [mref, h] = useMeasuredHeight(46);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(14, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  if (!show) {
    return (
      <button className="gba-restore" onClick={() => setShow(true)}>
        Show banner
      </button>
    );
  }
  return (
    <div className="gba-banner-wrap" role="status">
      <GlassStage height={h} draw={draw} ariaLabel="Announcement" style={{ borderRadius: 14 }}>
        <div className="gba-banner">
          <BannerContent onDismiss={() => setShow(false)} />
        </div>
        <div className="gba-banner gba-measure" aria-hidden="true" ref={mref}>
          <BannerContent measure />
        </div>
      </GlassStage>
    </div>
  );
}

const QA = [
  { q: "Does it need a glass runtime?", a: "No. Every component is a self-contained TSX file plus one stylesheet. Drop it in and it reads your theme variables." },
  { q: "Dark and light mode?", a: "Both, always. Colours only ever come from hsl(var(--token)), so a theme switch restyles everything with zero component changes." },
  { q: "Can I restyle the glass?", a: "Yes. Tune blur, tint and border tokens in the family stylesheet; the recipe keeps the liquid look intact." },
];

function AccItem({ item, isOpen, onToggle, i }: { item: { q: string; a: string }; isOpen: boolean; onToggle: () => void; i: number }) {
  const [mref, h] = useMeasuredHeight(46);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(14, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gba-acc-stage">
      <GlassStage height={h} draw={draw} ariaLabel={item.q} style={{ borderRadius: 14 }}>
        <div className={"gba-acc-item" + (isOpen ? " on" : "")}>
          <h3>
            <button
              className="gba-acc-head"
              aria-expanded={isOpen}
              aria-controls={"gba-acc-p" + i}
              onClick={onToggle}
            >
              {item.q}
              <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
            </button>
          </h3>
          <div className="gba-acc-panel" id={"gba-acc-p" + i} role="region" hidden={!isOpen}>
            <p>{item.a}</p>
          </div>
        </div>
        <div className={"gba-acc-item gba-measure" + (isOpen ? " on" : "")} aria-hidden="true" ref={mref}>
          <h3>
            <button className="gba-acc-head" tabIndex={-1}>
              {item.q}
              <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
            </button>
          </h3>
          <div className="gba-acc-panel" role="region" hidden={!isOpen}>
            <p>{item.a}</p>
          </div>
        </div>
      </GlassStage>
    </div>
  );
}

export function GlassAccordion2() {
  const [open, setOpen] = useState(0);
  return (
    <div className="gba-acc">
      {QA.map((item, i) => (
        <AccItem item={item} i={i} key={item.q} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}

const SNIPPET = 'import { GlassCard } from "@/components/catalog/GlassKitFamily";';

export function GlassCodeBlock() {
  const [copied, setCopied] = useState(false);
  const [mref, h] = useMeasuredHeight(92);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(16, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gba-code-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Code snippet" style={{ borderRadius: 16 }}>
        <figure className="gba-code">
          <figcaption className="gba-code-head">
            <span className="gba-code-lang">tsx</span>
            <button
              className="gba-copy"
              aria-live="polite"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(SNIPPET).catch(() => {});
                }
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </figcaption>
          <pre className="gba-code-body"><code>{SNIPPET}</code></pre>
        </figure>
        <figure className="gba-code gba-measure" aria-hidden="true" ref={mref}>
          <figcaption className="gba-code-head">
            <span className="gba-code-lang">tsx</span>
            <button className="gba-copy" tabIndex={-1}>Copy</button>
          </figcaption>
          <pre className="gba-code-body"><code>{SNIPPET}</code></pre>
        </figure>
      </GlassStage>
    </div>
  );
}
