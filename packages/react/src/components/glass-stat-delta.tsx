"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassStatDeltaProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  /** Change text, such as "+9 this week". */
  delta?: string;
  trend?: "up" | "down" | "flat";
}

/** Stat card on a glass lens with a change line. Uses a description list so label and value stay linked. The arrow is not the only signal: the trend is in the text for assistive tech. */
export function GlassStatDelta({ label, value, delta, trend = "up", className, ...props }: GlassStatDeltaProps) {
  const word = trend === "up" ? "up" : trend === "down" ? "down" : "unchanged";
  return (
    <GlassSurface radius={16} className={cn("w-full max-w-[14rem]", className)} {...props}>
      <dl className="m-0 p-4">
        <dt className="text-xs text-white/65">{label}</dt>
        <dd className="m-0 mt-0.5 text-2xl font-semibold tabular-nums">{value}</dd>
        {delta && (
          <dd className="m-0 mt-1 flex items-center gap-1 text-xs text-white/80">
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("size-2.5", trend === "down" && "rotate-180", trend === "flat" && "hidden")}><path d="M5 8V2M2.5 4.5 5 2l2.5 2.5" /></svg>
            <span className="sr-only">{word}: </span>
            {delta}
          </dd>
        )}
      </dl>
    </GlassSurface>
  );
}
