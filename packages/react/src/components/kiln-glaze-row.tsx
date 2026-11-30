"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KilnFinish = "gloss" | "satin" | "matte";

export interface KilnGlaze {
  id: string;
  /** Glaze as written, for example Celadon. */
  name: string;
  /** Finish: gloss, satin or matte. */
  finish: KilnFinish;
  /** Coats on the piece. */
  coats: number;
}

export interface KilnGlazeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Glazes on offer. */
  glazes: KilnGlaze[];
  /** Controlled selected id. */
  selected?: string;
  /** Initial selected id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
  onSelectedChange?: (id: string) => void;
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
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FINISH: Record<KilnFinish, string> = { gloss: "Gloss", satin: "Satin", matte: "Matte" };

/** A glaze choice row. A radio group of glazes, each with a round swatch that shows the finish by shape (solid for gloss, half filled for satin, dashed outline for matte) and the finish and coats in words (Gloss, 2 coats). Selected in words with a mark, arrow keys move the choice. Glazes are props, nothing is advised. */
const KilnGlazeRow = React.forwardRef<HTMLDivElement, KilnGlazeRowProps>(({ glazes, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(glazes.map((g) => g.id), selected, defaultSelected, onSelectedChange);
  const ch = glazes.find((g) => g.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Glaze" className="flex flex-col gap-2">
        {glazes.map((g, oi) => { const on = g.id === cur; return (
          <button key={g.id} type="button" role="radio" aria-checked={on} aria-disabled={!true} disabled={!true} data-id={g.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(g.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !true && "border-dashed")}>
            <span className="flex min-w-0 items-center gap-3"><svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeDasharray={g.finish === "matte" ? "3 3" : undefined} fill={g.finish === "gloss" ? "currentColor" : "none"} />{g.finish === "satin" && <path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" />}</svg><span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{g.name}</span><span className="block text-xs text-muted-foreground">{FINISH[g.finish]}, {plural(g.coats, "coat")}</span></span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${FINISH[ch.finish].toLowerCase()}, ${plural(ch.coats, "coat")}` : "Pick a glaze"}</p>
    </div>
  );
});
KilnGlazeRow.displayName = "KilnGlazeRow";

export { KilnGlazeRow };
