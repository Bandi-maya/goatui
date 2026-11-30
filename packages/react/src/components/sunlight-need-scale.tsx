"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SunlightNeedScaleProps extends Base {
  /** 1 (shade) to 4 (full sun). */
  level: 1 | 2 | 3 | 4;
}

const SUN = ["Shade", "Partial shade", "Partial sun", "Full sun"];

/** Four step scale of how much sun a plant needs, with the level in words. */
export const SunlightNeedScale = React.forwardRef<HTMLDivElement, SunlightNeedScaleProps>(({ level, className, label, ...props }, ref) => (
  <div ref={ref} role="img" aria-label={`${label ?? "Sunlight"}: ${SUN[level - 1]}, ${level} of 4`} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Sunlight"}</span><span className="text-xs font-semibold text-foreground">{SUN[level - 1]}</span></div>
    <div className="mt-2 flex items-center gap-2" aria-hidden>{[1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" width="22" height="22" className={cn("stroke-current", i <= level ? "fill-primary text-primary" : "fill-none text-muted-foreground opacity-50")} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></svg>)}</div>
  </div>
));
SunlightNeedScale.displayName = "SunlightNeedScale";
