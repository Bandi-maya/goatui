"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgendaSessionRowProps {
  title: string;
  /** For example "10:30 to 11:15". */
  time: string;
  room?: string;
  speaker?: string;
  track: string;
  /** Any CSS color for the track stripe. The track name is always written too. */
  trackColor: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  className?: string;
}

/** Schedule row with a track stripe and a Save toggle. */
function AgendaSessionRow({ title, time, room, speaker, track, trackColor, saved, defaultSaved = false, onSavedChange, className }: AgendaSessionRowProps) {
  const [inner, setInner] = React.useState(defaultSaved);
  const on = saved ?? inner;
  return (
    <div className={cn("flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <span aria-hidden className="self-stretch" style={{ width: 6, background: trackColor }} />
      <div className="min-w-0 flex-1 py-3"><p className="text-xs text-muted-foreground">{time}{room ? `, ${room}` : ""}</p><p className="text-sm font-medium text-foreground">{title}</p><p className="text-xs text-muted-foreground">{track}{speaker ? `, ${speaker}` : ""}</p></div>
      <button type="button" aria-pressed={on} aria-label={`${on ? "Remove from" : "Add to"} my schedule: ${title}`} onClick={() => { const n = !on; if (saved === undefined) setInner(n); onSavedChange?.(n); }} className={cn("mr-2 min-h-11 rounded-lg border px-3 text-sm transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted")}>{on ? "Saved" : "Save"}</button>
    </div>
  );
}

export { AgendaSessionRow };
