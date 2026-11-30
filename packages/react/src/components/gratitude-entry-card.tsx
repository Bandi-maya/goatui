"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GratitudeEntryCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** For example Tuesday 3 November. */
  dateLabel: string;
  /** Number of lines to write. */
  lines?: number;
  values?: readonly string[];
  defaultValues?: readonly string[];
  /** Placeholder per line. */
  prompts?: readonly string[];
  onValuesChange?: (values: string[]) => void;
  onSave?: (values: string[]) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A gratitude journal entry for one day with a fixed number of short lines. It counts how many are written, keeps Save off until there is at least one, and says what is left. */
const GratitudeEntryCard = React.forwardRef<HTMLElement, GratitudeEntryCardProps>(({ dateLabel, lines = 3, values, defaultValues = [], prompts = ["Something that went well", "Someone who helped", "A small thing you enjoyed"], onValuesChange, onSave, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(() => Array.from({ length: lines }, (_, i) => defaultValues[i] ?? "")), cur = values ? Array.from({ length: lines }, (_, i) => values[i] ?? "") : inner, id = React.useId();
  const written = cur.filter((v) => v.trim()).length;
  const set = (i: number, v: string) => { const n = [...cur]; n[i] = v; setInner(n); onValuesChange?.(n); };
  return (
    <section ref={ref} aria-label={`Gratitude entry, ${dateLabel}`} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{dateLabel}</p>
      <ol className="mt-2 flex flex-col gap-2">{cur.map((v, i) => <li key={i} className="flex items-start gap-2"><span aria-hidden className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-xs font-semibold tabular-nums text-foreground">{i + 1}</span><div className="flex-1"><label htmlFor={`${id}${i}`} className="sr-only">Gratitude {i + 1}</label><input id={`${id}${i}`} value={v} maxLength={120} placeholder={prompts[i] ?? "I am grateful for"} onChange={(e) => set(i, e.target.value)} className={cn("h-10 w-full rounded-md border border-border bg-background px-2 text-sm text-foreground placeholder:text-muted-foreground", focus)} /></div></li>)}</ol>
      <div className="mt-3 flex items-center gap-2"><p aria-live="polite" className="flex-1 text-xs text-muted-foreground">{written} of {lines} written</p><button type="button" disabled={written === 0} onClick={() => onSave?.(cur)} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-4 text-sm font-semibold text-background disabled:border-border disabled:bg-muted disabled:text-muted-foreground", focus)}>Save entry</button></div>
    </section>
  );
});
GratitudeEntryCard.displayName = "GratitudeEntryCard";

export { GratitudeEntryCard };
