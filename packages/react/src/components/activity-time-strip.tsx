"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ActivityTimeStripProps extends Base {
  /** Activity 0 to 3 for dawn, day, dusk and night. */
  activity: [number, number, number, number];
}

const PARTS = ["Dawn", "Day", "Dusk", "Night"];
const LEVEL = ["None", "Low", "Medium", "High"];

/** Four part strip of when a species is active. Each part names its level. */
export const ActivityTimeStrip = React.forwardRef<HTMLUListElement, ActivityTimeStripProps>(({ activity, className, label, ...props }, ref) => (
  <ul ref={ref} aria-label={label ?? "Activity by time of day"} className={cn("m-0 grid w-full max-w-md list-none grid-cols-4 gap-1.5 rounded-xl border border-border bg-card p-3", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {PARTS.map((p, i) => { const a = Math.min(3, Math.max(0, activity[i])); return (
      <li key={p} aria-label={`${p}: ${LEVEL[a]}`} className="text-center"><span className="mx-auto block h-10 w-full overflow-hidden rounded-md bg-muted" aria-hidden><span className="block w-full bg-primary" style={{ height: `${a * 33.3}%`, marginTop: `${100 - a * 33.3}%` }} /></span><span className="mt-1 block text-[11px] font-semibold text-foreground">{p}</span><span className="block text-[10px] text-muted-foreground">{LEVEL[a]}</span></li>); })}
  </ul>
));
ActivityTimeStrip.displayName = "ActivityTimeStrip";
