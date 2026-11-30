"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RoastLevelScaleProps extends Base {
  /** 1 (light) to 5 (dark). */
  level: number;
}

const ROAST = ["Light", "Medium light", "Medium", "Medium dark", "Dark"];

/** Five step roast scale from light to dark, with the level written out. */
export const RoastLevelScale = React.forwardRef<HTMLDivElement, RoastLevelScaleProps>(({ level, className, label, ...props }, ref) => {
  const l = Math.min(5, Math.max(1, Math.round(level)));
  return (
    <div ref={ref} role="img" aria-label={`${label ?? "Roast"}: ${ROAST[l - 1]}, ${l} of 5`} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Roast"}</span><span className="text-xs font-semibold text-foreground">{ROAST[l - 1]}</span></div>
      <div className="mt-2 flex gap-1" aria-hidden>{[1, 2, 3, 4, 5].map((i) => <span key={i} className={cn("h-3 flex-1 rounded-sm", i <= l ? "bg-foreground" : "bg-muted")} style={i <= l ? { opacity: 0.35 + i * 0.13 } : undefined} />)}</div>
    </div>
  );
});
RoastLevelScale.displayName = "RoastLevelScale";
