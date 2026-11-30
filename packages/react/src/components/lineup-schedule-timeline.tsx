"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/event-utils";

export interface LineupSlot {
  time: string;
  artist: string;
}

export interface LineupStage {
  stage: string;
  slots: readonly LineupSlot[];
}

export interface LineupScheduleTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  stages: readonly LineupStage[];
  /** Artists the user saved to their schedule. */
  saved?: readonly string[];
  defaultSaved?: readonly string[];
  onSavedChange?: (saved: string[]) => void;
}

/** Festival lineup grouped by stage. Each slot has a save toggle. */
const LineupScheduleTimeline = React.forwardRef<HTMLDivElement, LineupScheduleTimelineProps>(({ stages, saved, defaultSaved = [], onSavedChange, className, ...props }, ref) => {
  const [mine, setMine] = useControllable<readonly string[]>(saved, defaultSaved, (v) => onSavedChange?.([...v]));
  const toggle = (a: string) => setMine(mine.includes(a) ? mine.filter((x) => x !== a) : [...mine, a]);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[460px] flex-col gap-4 text-card-foreground", className)} {...props}>
      {stages.map((st) => (
        <section key={st.stage} aria-label={`${st.stage} schedule`}>
          <h3 className="m-0 mb-1 text-sm font-semibold">{st.stage}</h3>
          <ol className="m-0 list-none border-l-2 border-border p-0">
            {st.slots.map((s) => {
              const on = mine.includes(s.artist);
              return (
                <li key={`${s.time}-${s.artist}`} className="flex min-h-11 items-center gap-3 pl-3 text-sm">
                  <time className="w-14 shrink-0 tabular-nums text-muted-foreground">{s.time}</time>
                  <span className="flex-1">{s.artist}</span>
                  <button type="button" aria-pressed={on} aria-label={`Save ${s.artist}`} onClick={() => toggle(s.artist)} className={cn("min-h-11 rounded-full px-3 text-xs font-semibold", on ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground", focusRing)}>{on ? "Saved" : "Save"}</button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
});
LineupScheduleTimeline.displayName = "LineupScheduleTimeline";

export { LineupScheduleTimeline };
