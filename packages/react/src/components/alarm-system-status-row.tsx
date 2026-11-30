"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AlarmState = "armed" | "disarmed" | "triggered" | "fault";

export interface AlarmSystemStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** System name, for example Hall panel. */
  system: string;
  /** State reported by the panel. */
  state: AlarmState;
  /** Zones on the system. */
  zones?: number;
  /** Last event text, for example Armed 22:10. */
  lastEvent?: string;
}

const AS: Record<AlarmState, { word: string; frame: string }> = {
  armed: { word: "Armed", frame: "border-success" },
  disarmed: { word: "Disarmed", frame: "border-border" },
  triggered: { word: "Alarm triggered", frame: "border-destructive" },
  fault: { word: "Fault reported", frame: "border-warning" },
};

/** An alarm system status row. System, the reported state in words (Armed, Disarmed, Alarm triggered, Fault reported) with a frame from the success, plain, destructive and warning tokens, zones and the last event. Triggered is announced as an alert. The state comes from the parent. */
const AlarmSystemStatusRow = React.forwardRef<HTMLDivElement, AlarmSystemStatusRowProps>(({ system, state, zones, lastEvent, className, ...props }, ref) => (
  <div ref={ref} role={state === "triggered" ? "alert" : "status"} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", AS[state].frame, className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{system}</p><p className="text-xs font-semibold text-foreground">{AS[state].word}</p></div>
    {(zones !== undefined || lastEvent) && <p className="text-xs text-muted-foreground">{zones !== undefined ? `${zones} ${zones === 1 ? "zone" : "zones"}` : ""}{zones !== undefined && lastEvent ? ", " : ""}{lastEvent}</p>}
  </div>
));
AlarmSystemStatusRow.displayName = "AlarmSystemStatusRow";

export { AlarmSystemStatusRow };
