"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LayerListRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onChange"> {
  name: string;
  /** Kind of object, shown as a small badge letter. */
  kind?: "shape" | "text" | "note" | "image" | "group";
  selected?: boolean;
  visible?: boolean;
  locked?: boolean;
  onSelectLayer?: () => void;
  onVisibleChange?: (visible: boolean) => void;
  onLockedChange?: (locked: boolean) => void;
  onRename?: (name: string) => void;
}

const glyph = { shape: "◻", text: "T", note: "N", image: "I", group: "G" };

/** One row of a layer panel. Press the name to select, press F2 or Enter on it to rename, and use the eye and lock toggles. Hidden layers dim and locked layers show a lock. */
const LayerListRow = React.forwardRef<HTMLDivElement, LayerListRowProps>(({ name, kind = "shape", selected, visible = true, locked, onSelectLayer, onVisibleChange, onLockedChange, onRename, className, ...props }, ref) => {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(name);
  const ic = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const done = (save: boolean) => { setEditing(false); if (save && draft.trim() && draft.trim() !== name) onRename?.(draft.trim()); else setDraft(name); };
  const tog = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted";
  return (
    <div ref={ref} className={cn("flex w-72 max-w-full items-center gap-1 rounded-full pl-2 pr-1", selected ? "bg-primary/10" : "", className)} {...props}>
      <span aria-hidden className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{glyph[kind]}</span>
      {editing ? <input autoFocus aria-label="Layer name" value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => done(true)} onKeyDown={(e) => { if (e.key === "Enter") done(true); if (e.key === "Escape") done(false); }} className="h-9 min-w-0 flex-1 rounded-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        : <button type="button" aria-pressed={selected} onClick={onSelectLayer} onDoubleClick={() => { setDraft(name); setEditing(true); }} onKeyDown={(e) => { if (e.key === "F2") { e.preventDefault(); setDraft(name); setEditing(true); } }} className={cn("h-11 min-w-0 flex-1 truncate rounded-full px-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected ? "font-semibold text-foreground" : "text-foreground", !visible && "opacity-50")}>{name}</button>}
      <button type="button" aria-pressed={locked} aria-label={(locked ? "Unlock " : "Lock ") + name} onClick={() => onLockedChange?.(!locked)} className={cn(tog, locked ? "text-foreground" : "text-muted-foreground/60")}><svg {...ic}><rect x="3.500" y="7.500" width="9" height="6" rx="2" />{locked ? <path d="M5.500 7.500v-2a2.500 2.500 0 0 1 5 0v2" /> : <path d="M5.500 7.500v-2a2.500 2.500 0 0 1 4.800-1" />}</svg></button>
      <button type="button" aria-pressed={!visible} aria-label={(visible ? "Hide " : "Show ") + name} onClick={() => onVisibleChange?.(!visible)} className={cn(tog, visible ? "text-foreground" : "text-muted-foreground/60")}><svg {...ic}><path d="M1.500 8S4 3.500 8 3.500 14.500 8 14.500 8 12 12.500 8 12.500 1.500 8 1.500 8z" /><circle cx="8" cy="8" r="2" />{!visible && <path d="M3 13 13 3" />}</svg></button>
    </div>
  );
});
LayerListRow.displayName = "LayerListRow";
export { LayerListRow };
