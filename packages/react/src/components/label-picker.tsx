"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickerLabel { id: string; name: string; /** Any CSS color for the dot. */ color: string }

export interface LabelPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  labels: PickerLabel[];
  /** Controlled selected ids. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (ids: string[]) => void;
}

/** A multi-select label list with a filter field. Selected labels pin to the top as fully rounded chips you can remove. */
const LabelPicker = React.forwardRef<HTMLDivElement, LabelPickerProps>(({ labels, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const sel = value ?? inner;
  const [q, setQ] = React.useState("");
  const toggle = (id: string) => { const n = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]; if (value === undefined) setInner(n); onValueChange?.(n); };
  const chosen = labels.filter((l) => sel.includes(l.id));
  const rest = labels.filter((l) => !sel.includes(l.id) && l.name.toLowerCase().includes(q.toLowerCase()));
  const dot = (c: string) => <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c }} />;
  return (
    <div ref={ref} className={cn("w-72 max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
      {chosen.length > 0 && <div className="mb-2 flex flex-wrap gap-1.5" aria-label="Selected labels">{chosen.map((l) => <button key={l.id} type="button" aria-label={"Remove " + l.name} onClick={() => toggle(l.id)} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary pl-3 pr-2.5 text-xs font-medium text-primary-foreground active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{l.name}<span aria-hidden>x</span></button>)}</div>}
      <input type="search" aria-label="Filter labels" placeholder="Filter labels" value={q} onChange={(e) => setQ(e.target.value)} className="mb-2 h-11 w-full rounded-full border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <ul className="m-0 flex max-h-48 list-none flex-col gap-0.5 overflow-y-auto p-0">
        {rest.length === 0 && <li className="p-3 text-center text-sm text-muted-foreground">No labels.</li>}
        {rest.map((l) => <li key={l.id}><button type="button" onClick={() => toggle(l.id)} className="flex min-h-11 w-full items-center gap-3 rounded-full px-3 text-left text-sm text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{dot(l.color)}{l.name}</button></li>)}
      </ul>
    </div>
  );
});
LabelPicker.displayName = "LabelPicker";

export { LabelPicker };
