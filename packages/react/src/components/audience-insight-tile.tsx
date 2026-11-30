"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AudienceInsightTileProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  /** Headline value, for example "62%". */
  value: string;
  /** Segments as share percentages. They need not sum to 100. */
  segments: { label: string; share: number }[];
  caption?: string;
}

/** Audience insight with a headline value and a ranked share bar list. */
export const AudienceInsightTile = React.forwardRef<HTMLElement, AudienceInsightTileProps>(({ title, value, segments, caption, className, label, ...props }, ref) => (
  <section ref={ref as React.Ref<HTMLDivElement>} aria-label={label ?? title} className={cn("box-border grid w-full max-w-xs gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <div className="grid gap-0.5"><h3 className="m-0 text-xs font-medium text-muted-foreground">{title}</h3><p className="m-0 text-2xl font-semibold tabular-nums text-foreground">{value}</p></div>
    <ul className="m-0 grid list-none gap-2 p-0">
      {[...segments].sort((a, b) => b.share - a.share).map((s) => (
        <li key={s.label} className="grid gap-1"><div className="flex justify-between text-xs"><span className="text-foreground">{s.label}</span><span className="tabular-nums text-muted-foreground">{s.share}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-muted" role="presentation"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, s.share))}%` }} /></div></li>
      ))}
    </ul>
    {caption && <p className="m-0 text-[11px] text-muted-foreground">{caption}</p>}
  </section>
));
AudienceInsightTile.displayName = "AudienceInsightTile";
