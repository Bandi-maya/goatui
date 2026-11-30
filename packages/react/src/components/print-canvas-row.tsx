"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintCanvasOption {
  id: string;
  name: string;
  /** Note, for example 38 mm deep bars. */
  note?: string;
  /** Extra fee. Zero reads Included. */
  fee?: number;
}

export interface PrintCanvasRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bar depths on offer. */
  depths: PrintCanvasOption[];
  /** Frame styles on offer, including a no frame choice. */
  frames: PrintCanvasOption[];
  /** Fee to add a hanging kit. Zero reads Included. */
  hangFee?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Initial depth id. */
  defaultDepth?: string;
  /** Initial frame id. */
  defaultFrame?: string;
  /** Initial hanging kit state. */
  defaultHang?: boolean;
  /** Called with the depth id, the frame id and the hanging kit state. */
  onCanvasChange?: (depth: string | undefined, frame: string | undefined, hang: boolean) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A canvas and frame row. Two radio groups, bar depth and frame style, each with the extra fee, and a Hanging kit switch. The result is written out (Deep bars, Black frame, hanging kit, $34.00 extra). Choices and fees are props. */
const PrintCanvasRow = React.forwardRef<HTMLDivElement, PrintCanvasRowProps>(({ depths, frames, hangFee = 0, currency = "$", defaultDepth, defaultFrame, defaultHang = false, onCanvasChange, className, ...props }, ref) => {
  const d = useRadio(depths.map((x) => x.id), undefined, defaultDepth);
  const f = useRadio(frames.map((x) => x.id), undefined, defaultFrame);
  const [h, flip] = useSwitch(undefined, defaultHang);
  const dd = depths.find((x) => x.id === d.cur);
  const ff = frames.find((x) => x.id === f.cur);
  const extra = (dd?.fee ?? 0) + (ff?.fee ?? 0) + (h ? hangFee : 0);
  const note = (a: string | undefined, b: string | undefined, c: boolean) => onCanvasChange?.(a, b, c);
  const group = (label: string, list: PrintCanvasOption[], g: ReturnType<typeof useRadio>, other: (id: string) => void) => (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-2"><p className="text-xs font-semibold text-foreground">{label}</p>
      {list.map((x, i) => { const on = x.id === g.cur; return (
        <button key={x.id} type="button" role="radio" aria-checked={on} data-id={x.id} tabIndex={on || (g.cur === undefined && i === 0) ? 0 : -1} onClick={() => { g.pick(x.id); other(x.id); }} onKeyDown={(e) => g.onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
          <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{x.name}</span><span className="block break-words text-xs text-muted-foreground">{x.fee ? `+${money(x.fee, currency)}` : "Included"}{x.note ? `, ${x.note}` : ""}</span></span>
          {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
        </button>); })}
    </div>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-3">{group("Bar depth", depths, d, (id) => note(id, f.cur, h))}{group("Frame style", frames, f, (id) => note(d.cur, id, h))}</div>
      <button type="button" role="switch" aria-checked={h} onClick={() => { flip(); note(d.cur, f.cur, !h); }} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2", h ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">Hanging kit, {hangFee ? `+${money(hangFee, currency)}` : "included"}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{h && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{h ? "Added" : "Not added"}</span></button>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{[dd?.name ?? "No depth", ff?.name ?? "No frame style", h ? "hanging kit" : "no hanging kit"].join(", ")}, {extra === 0 ? "no extra cost" : `${money(extra, currency)} extra`}</p>
    </div>
  );
});
PrintCanvasRow.displayName = "PrintCanvasRow";

export { PrintCanvasRow };
