"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";

export interface LabelTagFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Labels that can be picked. */
  suggestions?: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (labels: string[]) => void;
  /** Allow typing a label that is not in the suggestions. */
  allowCreate?: boolean;
}

const tones = ["bg-sky-500", "bg-emerald-500", "bg-amber-400", "bg-orange-500", "bg-pink-500", "bg-teal-500"];
const tone = (s: string) => tones[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];

/** Labels as removable chips with an Add button. Typing filters the suggestions, Enter picks the first match or creates a new label, Backspace on an empty box removes the last chip. */
const LabelTagField = React.forwardRef<HTMLDivElement, LabelTagFieldProps>(({ suggestions = [], value, defaultValue = [], onValueChange, allowCreate = true, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const sel = value ?? inner;
  const set = (n: string[]) => { if (value === undefined) setInner(n); onValueChange?.(n); };
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const root = React.useRef<HTMLDivElement>(null);
  const close = React.useCallback(() => { setOpen(false); setQ(""); }, []);
  useOutsidePress(root, open, close);
  const id = React.useId();
  const hits = suggestions.filter((s) => !sel.includes(s) && s.toLowerCase().includes(q.trim().toLowerCase()));
  const add = (l: string) => { if (l && !sel.includes(l)) set([...sel, l]); setQ(""); };
  const enter = () => { const t = q.trim(); if (hits[0]) add(hits[0]); else if (t && allowCreate && !sel.some((s) => s.toLowerCase() === t.toLowerCase())) add(t); };
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative w-80 max-w-full", className)} {...props}>
      <ul className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
        {sel.map((l) => <li key={l} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card pl-3 pr-1 text-sm text-foreground"><span aria-hidden className={cn("h-2 w-2 rounded-full", tone(l))} />{l}<button type="button" aria-label={"Remove " + l} onClick={() => set(sel.filter((x) => x !== l))} className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M2 2l6 6M8 2 2 8" /></svg></button></li>)}
        <li className="list-none"><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex h-11 items-center rounded-full border border-dashed border-border px-4 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Add label</button></li>
      </ul>
      {open && (
        <div id={id} className="absolute left-0 top-full z-10 mt-2 w-full rounded-2xl border border-border bg-card p-2 shadow-lg" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
          <input autoFocus aria-label="Find or create a label" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); enter(); } else if (e.key === "Backspace" && !q && sel.length) set(sel.slice(0, -1)); }} placeholder="Find or create" className="h-11 w-full min-w-0 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <ul className="m-0 mt-1 flex max-h-40 list-none flex-col overflow-auto p-0">
            {hits.map((s) => <li key={s} className="list-none"><button type="button" onClick={() => add(s)} className="flex h-11 w-full items-center gap-2 rounded-full px-3 text-left text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><span aria-hidden className={cn("h-2 w-2 rounded-full", tone(s))} />{s}</button></li>)}
            {!hits.length && !(allowCreate && q.trim()) && <li className="px-3 py-2 text-sm text-muted-foreground">No more labels.</li>}
            {!hits.length && allowCreate && q.trim() && <li className="list-none"><button type="button" onClick={() => add(q.trim())} className="flex h-11 w-full items-center rounded-full px-3 text-left text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Create "{q.trim()}"</button></li>}
          </ul>
        </div>
      )}
    </div>
  );
});
LabelTagField.displayName = "LabelTagField";
export { LabelTagField };
