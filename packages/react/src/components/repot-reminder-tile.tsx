"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepotReminderTileProps extends Base {
  plant: string;
  /** Due text passed in, for example "Due in 2 weeks". */
  due: string;
  /** Suggested pot, for example "20 cm pot". */
  pot?: string;
  onDone?: () => void;
  onSnooze?: () => void;
}

/** Reminder tile for repotting a plant, with a done and a snooze action. */
export const RepotReminderTile = React.forwardRef<HTMLDivElement, RepotReminderTileProps>(({ plant, due, pot, onDone, onSnooze, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Repot"}</p>
    <p className="m-0 mt-1 text-sm font-semibold text-foreground">{plant}</p>
    <p className="m-0 text-xs text-muted-foreground">{due}{pot ? ` \u00b7 ${pot}` : ""}</p>
    {(onDone || onSnooze) && <div className="mt-2 flex gap-2">{onDone && <button type="button" onClick={onDone} aria-label={`Mark ${plant} repotted`} className="h-8 appearance-none rounded-full border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Done</button>}{onSnooze && <button type="button" onClick={onSnooze} aria-label={`Snooze repot for ${plant}`} className="h-8 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Snooze</button>}</div>}
  </div>
));
RepotReminderTile.displayName = "RepotReminderTile";
