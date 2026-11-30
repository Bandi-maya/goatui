"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SignatureValue {
  mode: "typed" | "drawn";
  /** Typed name, or an SVG path string for a drawn signature. */
  value: string;
}

export interface SignatureBlockProps {
  /** Signer name printed under the line. */
  signer: string;
  /** Called with the signature when Apply is pressed, and with null on Clear. */
  onChange?: (sig: SignatureValue | null) => void;
  /** Label above the line. Default "Signature". */
  label?: string;
  className?: string;
}

/** Signature block: type your name or draw it with a pointer, then Apply. Clear starts over. */
function SignatureBlock({ signer, onChange, label = "Signature", className }: SignatureBlockProps) {
  const [mode, setMode] = React.useState<"typed" | "drawn">("typed");
  const [typed, setTyped] = React.useState("");
  const [strokes, setStrokes] = React.useState<string[]>([]);
  const [applied, setApplied] = React.useState<SignatureValue | null>(null);
  const drawing = React.useRef(false);
  const svg = React.useRef<SVGSVGElement>(null);
  const uid = React.useId();
  const pt = (e: React.PointerEvent) => { const r = svg.current!.getBoundingClientRect(); return `${Math.round(((e.clientX - r.left) / (r.width || 1)) * 300)} ${Math.round(((e.clientY - r.top) / (r.height || 1)) * 100)}`; };
  const canApply = mode === "typed" ? typed.trim().length > 0 : strokes.length > 0;
  const apply = () => { const v: SignatureValue = mode === "typed" ? { mode, value: typed.trim() } : { mode, value: strokes.join(" ") }; setApplied(v); onChange?.(v); };
  const clear = () => { setTyped(""); setStrokes([]); setApplied(null); onChange?.(null); };
  const tab = (m: "typed" | "drawn", t: string) => <button type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={cn("min-h-11 rounded-lg px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", mode === m ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}>{t}</button>;
  return (
    <section aria-label={label} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-4 text-card-foreground", className)}>
      <div role="radiogroup" aria-label="Signature method" className="mb-3 flex gap-1">{tab("typed", "Type")}{tab("drawn", "Draw")}</div>
      {mode === "typed" ? (
        <>
          <label htmlFor={`${uid}-t`} className="sr-only">Type your name</label>
          <input id={`${uid}-t`} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Type your name" className="min-h-11 w-full rounded-xl border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <p aria-hidden="true" className="mt-2 flex h-20 items-end border-b border-foreground/60 pb-1 text-3xl italic" style={{ fontFamily: "'Snell Roundhand', 'Segoe Script', cursive" }}>{typed}</p>
        </>
      ) : (
        <svg ref={svg} viewBox="0 0 300 100" role="img" aria-label="Signature drawing area" className="h-24 w-full touch-none rounded-xl border border-dashed border-border bg-background"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); drawing.current = true; setStrokes((s) => [...s, `M ${pt(e)}`]); }}
          onPointerMove={(e) => { if (drawing.current) setStrokes((s) => s.map((d, i) => (i === s.length - 1 ? `${d} L ${pt(e)}` : d))); }}
          onPointerUp={() => { drawing.current = false; }}>
          {strokes.map((d, i) => <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground" />)}
        </svg>
      )}
      <p className="mt-1 text-xs text-muted-foreground">{signer}</p>
      <div className="mt-2 flex gap-2">
        <button type="button" disabled={!canApply} onClick={apply} className="min-h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Apply</button>
        <button type="button" onClick={clear} className="min-h-11 rounded-xl px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button>
      </div>
      <p role="status" className="mt-1 text-sm text-success">{applied ? `Signed as ${signer}` : ""}</p>
    </section>
  );
}

export { SignatureBlock };
