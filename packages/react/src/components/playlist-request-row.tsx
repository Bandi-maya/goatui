"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SongRule = "must" | "maybe" | "never";

export interface PlaylistRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  song: string;
  artist: string;
  /** Who asked for it. */
  requestedBy: string;
  value?: SongRule;
  defaultValue?: SongRule;
  onValueChange?: (rule: SongRule) => void;
}

const R: { id: SongRule; label: string }[] = [{ id: "must", label: "Must play" }, { id: "maybe", label: "If time" }, { id: "never", label: "Do not play" }];

/** A music playlist request row. The song, artist and who asked, and a radio group to tell the DJ: Must play (solid), If time (dashed), Do not play (struck through). The words carry the choice, not the colour. */
const PlaylistRequestRow = React.forwardRef<HTMLDivElement, PlaylistRequestRowProps>(({ song, artist, requestedBy, value, defaultValue = "maybe", onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<SongRule>(defaultValue);
  const v = value ?? inner;
  const pick = (r: SongRule) => { if (value === undefined) setInner(r); onValueChange?.(r); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className={cn("break-words text-sm font-semibold text-foreground", v === "never" && "line-through")}>{song}</p>
      <p className="text-xs text-muted-foreground">{artist}, asked by {requestedBy}</p>
      <div role="radiogroup" aria-label={`DJ note for ${song}`} className="mt-2 grid grid-cols-3 gap-1.5">
        {R.map((r) => { const on = v === r.id; return (
          <button key={r.id} type="button" role="radio" aria-checked={on} onClick={() => pick(r.id)} className={cn("flex min-h-10 items-center justify-center gap-1 whitespace-nowrap rounded-md border-2 px-1 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? (r.id === "must" ? "border-foreground bg-foreground text-background" : r.id === "maybe" ? "border-dashed border-foreground bg-muted text-foreground" : "border-foreground bg-muted text-foreground line-through") : "border-border text-foreground hover:bg-muted")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{r.label}</button>
        ); })}
      </div>
    </div>
  );
});
PlaylistRequestRow.displayName = "PlaylistRequestRow";

export { PlaylistRequestRow };
