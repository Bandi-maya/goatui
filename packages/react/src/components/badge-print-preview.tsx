"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export interface BadgePrintPreviewProps {
  name: string;
  organization?: string;
  role?: string;
  event: string;
  /** Short accent text such as "Speaker". */
  badgeType?: string;
  onPrint?: (options: { size: BadgeSize; copies: number }) => void;
  className?: string;
}
export type BadgeSize = "a6" | "cr80";
const sizes: Record<BadgeSize, { label: string; ratio: string }> = { a6: { label: "A6 (105 x 148 mm)", ratio: "105 / 148" }, cr80: { label: "Card (86 x 54 mm)", ratio: "54 / 86" } };

/** Name badge preview. Size and copies change the preview and the print request; Print calls onPrint (or the browser print when none is given). Badge stays black on white as it will print. */
function BadgePrintPreview({ name, organization, role, event, badgeType, onPrint, className }: BadgePrintPreviewProps) {
  const uid = React.useId();
  const [size, setSize] = React.useState<BadgeSize>("a6");
  const [copies, setCopies] = React.useState(1);
  const [msg, setMsg] = React.useState("");
  const inp = "min-h-11 rounded-lg border border-border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section aria-label="Badge print preview" className={cn("w-full max-w-sm space-y-3 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)}>
      <div role="img" aria-label={`Badge preview for ${name}${badgeType ? ", " + badgeType : ""}`} className="mx-auto flex w-48 flex-col items-center justify-between rounded-lg border border-neutral-300 bg-white p-3 text-center text-black shadow-sm" style={{ aspectRatio: sizes[size].ratio }}>
        <p className="text-[10px] uppercase tracking-wide text-neutral-600">{event}</p>
        <div><p className="text-xl font-bold leading-tight">{name}</p>{role && <p className="text-xs">{role}</p>}{organization && <p className="text-xs text-neutral-600">{organization}</p>}</div>
        {badgeType ? <p className="w-full rounded bg-black py-1 text-xs font-semibold uppercase tracking-wide text-white">{badgeType}</p> : <span />}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1"><label htmlFor={`${uid}s`} className="block text-sm text-foreground">Size</label><select id={`${uid}s`} value={size} onChange={(e) => setSize(e.target.value as BadgeSize)} className={cn(inp, "w-full")}>{(Object.keys(sizes) as BadgeSize[]).map((k) => <option key={k} value={k}>{sizes[k].label}</option>)}</select></div>
        <div><label htmlFor={`${uid}c`} className="block text-sm text-foreground">Copies</label><input id={`${uid}c`} type="number" min={1} max={20} value={copies} onChange={(e) => setCopies(Math.max(1, Math.min(20, Math.floor(Number(e.target.value)) || 1)))} className={cn(inp, "w-20")} /></div>
      </div>
      <button type="button" className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { if (onPrint) onPrint({ size, copies }); else if (typeof window !== "undefined") window.print(); setMsg(`Sent ${copies} ${copies === 1 ? "copy" : "copies"} to print.`); }}>Print badge</button>
      <p role="status" className="text-sm text-muted-foreground">{msg}</p>
    </section>
  );
}

export { BadgePrintPreview };
