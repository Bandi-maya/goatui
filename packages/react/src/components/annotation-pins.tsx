"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnnotationPin {
  id: string;
  /** Position as a percent of the surface, 0 to 100. */
  x: number;
  y: number;
  text: string;
  resolved?: boolean;
}

export interface AnnotationPinsProps {
  pins?: readonly AnnotationPin[];
  defaultPins?: readonly AnnotationPin[];
  onPinsChange?: (pins: AnnotationPin[]) => void;
  /** The content being annotated. */
  children: React.ReactNode;
  className?: string;
}

/** Comment pins over any content. Turn on Add pins, click the surface to drop a pin, write a comment, then resolve or delete it. */
function AnnotationPins({ pins, defaultPins = [], onPinsChange, children, className }: AnnotationPinsProps) {
  const [inner, setInner] = React.useState<AnnotationPin[]>([...defaultPins]);
  const list = pins ?? inner;
  const [adding, setAdding] = React.useState(false);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState<{ x: number; y: number } | null>(null);
  const [text, setText] = React.useState("");
  const ref = React.useRef<HTMLDivElement>(null);
  const uid = React.useId();
  const commit = (n: AnnotationPin[]) => { if (pins === undefined) setInner(n); onPinsChange?.(n); };
  const place = (e: React.MouseEvent) => {
    if (!adding) return;
    const r = ref.current!.getBoundingClientRect();
    setDraft({ x: Math.round(((e.clientX - r.left) / (r.width || 1)) * 100), y: Math.round(((e.clientY - r.top) / (r.height || 1)) * 100) });
    setOpenId(null);
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft || !text.trim()) return;
    const id = `${uid}-${list.length + 1}-${Date.now()}`;
    commit([...list, { id, ...draft, text: text.trim() }]);
    setDraft(null); setText(""); setAdding(false); setOpenId(id);
  };
  const open = list.find((p) => p.id === openId);
  return (
    <div className={cn("w-full", className)}>
      <button type="button" aria-pressed={adding} onClick={() => { setAdding(!adding); setDraft(null); }} className={cn("mb-2 min-h-11 rounded-xl border border-border px-4 text-sm font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", adding ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted")}>
        {adding ? "Click the page to place a pin" : "Add pin"}
      </button>
      <div ref={ref} onClick={place} className={cn("relative", adding && "cursor-crosshair")}>
        {children}
        {list.map((p, i) => (
          <button key={p.id} type="button" aria-label={`Comment ${i + 1}${p.resolved ? ", resolved" : ""}`} aria-expanded={openId === p.id} onClick={(e) => { e.stopPropagation(); setOpenId(openId === p.id ? null : p.id); setDraft(null); }} style={{ left: `${p.x}%`, top: `${p.y}%` }} className={cn("absolute z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-background text-xs font-bold shadow transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", p.resolved ? "bg-muted-foreground text-background" : "bg-primary text-primary-foreground")}>{i + 1}</button>
        ))}
        {draft && (
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} style={{ left: `${Math.min(draft.x, 60)}%`, top: `${draft.y}%` }} className="absolute z-20 w-56 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg">
            <label htmlFor={`${uid}-c`} className="sr-only">Comment</label>
            <textarea id={`${uid}-c`} autoFocus value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder="Write a comment" className="w-full rounded-lg border border-input bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <div className="mt-1 flex justify-end gap-1"><button type="button" onClick={() => setDraft(null)} className="min-h-11 rounded-lg px-3 text-sm hover:bg-muted">Cancel</button><button type="submit" disabled={!text.trim()} className="min-h-11 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground disabled:opacity-40">Save</button></div>
          </form>
        )}
        {open && (
          <div role="dialog" aria-label="Comment" onClick={(e) => e.stopPropagation()} style={{ left: `${Math.min(open.x, 60)}%`, top: `${open.y}%` }} className="absolute z-20 mt-5 w-56 rounded-xl border border-border bg-popover p-3 text-sm text-popover-foreground shadow-lg">
            <p>{open.text}</p>
            <div className="mt-1 flex justify-end gap-1">
              <button type="button" onClick={() => commit(list.map((p) => (p.id === open.id ? { ...p, resolved: !p.resolved } : p)))} className="min-h-11 rounded-lg px-3 hover:bg-muted">{open.resolved ? "Reopen" : "Resolve"}</button>
              <button type="button" onClick={() => { commit(list.filter((p) => p.id !== open.id)); setOpenId(null); }} className="min-h-11 rounded-lg px-3 text-destructive hover:bg-muted">Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export { AnnotationPins };
