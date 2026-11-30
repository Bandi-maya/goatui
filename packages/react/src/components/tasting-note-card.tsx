"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TastingNoteCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Wine, roast or recipe name. */
  name: string;
  /** Producer, origin or vintage line. */
  subtitle?: string;
  rating: number;
  /** Top of the scale. Default 10. */
  max?: number;
  /** Tasting date text. */
  date?: string;
  notes?: string;
  flavors?: string[];
}

/** Tasting note with a rating wheel, notes and flavor words. The score is also written as text. */
export const TastingNoteCard = React.forwardRef<HTMLDivElement, TastingNoteCardProps>(({ name, subtitle, rating, max = 10, date, notes, flavors, className, label, ...props }, ref) => {
  const r = 26; const c = 2 * Math.PI * r;
  const ratio = max > 0 ? Math.min(1, Math.max(0, rating / max)) : 0;
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div role="img" aria-label={label ?? `Rating ${rating} of ${max}`} className="relative h-16 w-16 sm:row-span-2">
        <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden><circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" className="stroke-muted" /><circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - ratio)} className="stroke-primary transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none" /></svg>
        <span className="absolute inset-0 grid place-items-center text-base font-bold tabular-nums text-foreground">{rating}</span>
      </div>
      <div className="min-w-0 overflow-hidden"><h3 className="m-0 truncate text-base font-semibold text-foreground">{name}</h3>{subtitle && <p className="m-0 truncate text-xs text-muted-foreground">{subtitle}</p>}<p className="m-0 text-xs tabular-nums text-muted-foreground">{rating} of {max}{date && ` · ${date}`}</p></div>
      <div className="col-span-2 grid gap-2 sm:col-span-1 sm:col-start-2">
        {notes && <p className="m-0 text-sm text-foreground">{notes}</p>}
        {flavors && flavors.length > 0 && <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">{flavors.map((f) => <li key={f} className="rounded-full bg-muted px-2 py-0.5 text-xs text-foreground">{f}</li>)}</ul>}
      </div>
    </div>
  );
});
TastingNoteCard.displayName = "TastingNoteCard";
