"use client";

import { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass commerce + disclosure drawn with the real glass4 engine and
   the approved Drive recipes (cap) UNMODIFIED: billing toggle, accordion,
   tooltip. Panels are canvas glass; controls over the glass stay DOM.
   Theme-aware ink; responsive from the start; natural width, never
   stretched. Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- billing toggle ---------- */

export function GlassBillingToggle() {
  const [yearly, setYearly] = useState(true);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gpr-bill-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gpr-bill">
        <div className="gpr-bill-toggle" role="group" aria-label="Billing period">
          <button className={"gpr-bill-btn" + (!yearly ? " on" : "")} aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
          <button className={"gpr-bill-btn" + (yearly ? " on" : "")} aria-pressed={yearly} onClick={() => setYearly(true)}>
            Yearly <span className="gpr-save">-20%</span>
          </button>
        </div>
        <div className="gpr-bill-price" aria-live="polite">
          <strong>{yearly ? "$12" : "$15"}</strong>
          <span>/ seat / month{yearly ? ", billed yearly" : ""}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- accordion ---------- */

const FAQ = [
  { q: "Does it work with my theme?", a: "Yes. Every component reads colours from the site theme variables, so dark, light and custom themes all work without edits." },
  { q: "Can I copy just one component?", a: "Yes. Open any component and use Copy code. You get a self-contained TSX file plus its CSS." },
  { q: "Are animations optional?", a: "Motion uses short ease-out transitions. They respect your reduced-motion system setting." },
];

function AccItem({ q, a, i, open, onToggle }: { q: string; a: string; i: number; open: boolean; onToggle: () => void }) {
  const draw = useCallback(drawCap(16), []);
  return (
    <div className={"gpr-acc-item" + (open ? " open" : "")}>
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 16 }} />
      <div className="gpr-acc-body">
        <button
          className="gpr-acc-head"
          aria-expanded={open}
          aria-controls={"gpr-panel-" + i}
          id={"gpr-head-" + i}
          onClick={onToggle}
        >
          {q}
          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 5.5 7 9.5 11 5.5" /></svg>
        </button>
        <div
          className="gpr-acc-panel"
          id={"gpr-panel-" + i}
          role="region"
          aria-labelledby={"gpr-head-" + i}
          hidden={!open}
        >
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

export function GlassAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="gpr-acc">
      {FAQ.map((f, i) => (
        <AccItem key={f.q} q={f.q} a={f.a} i={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

/* ---------- tooltip ---------- */

export function GlassTooltipDemo() {
  const [show, setShow] = useState<string | null>(null);
  const draw = useCallback(drawCap(20), []);
  const Tip = ({ id, label, children, side = "top" }: { id: string; label: string; children: React.ReactNode; side?: "top" | "bottom" }) => (
    <span className="gpr-tip-wrap">
      <button
        className="gpr-btn"
        aria-describedby={show === id ? "gpr-tip-" + id : undefined}
        onMouseEnter={() => setShow(id)}
        onMouseLeave={() => setShow(null)}
        onFocus={() => setShow(id)}
        onBlur={() => setShow(null)}
      >
        {children}
      </button>
      {show === id && (
        <span className={"gpr-tip " + side} role="tooltip" id={"gpr-tip-" + id}>{label}</span>
      )}
    </span>
  );
  return (
    <div className="gpr-tip-stage">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gpr-tip-demo">
        <Tip id="copy" label="Copy code">Copy</Tip>
        <Tip id="theme" label="Switch theme" side="bottom">Theme</Tip>
        <Tip id="share" label="Share link">Share</Tip>
      </div>
    </div>
  );
}
