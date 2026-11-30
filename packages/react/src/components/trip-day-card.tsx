"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripDayCardProps extends Base {
  /** Day number, for example 3. */
  day: number;
  /** Date text passed in. */
  date: string;
  title: string;
  /** Weather word, for example "Sunny". */
  weather?: string;
  /** Temperature text, for example "24 C". */
  temp?: string;
  summary?: string;
  onOpen?: () => void;
}

/** Card for one day of a trip with a weather chip. The weather is written as a word. */
export const TripDayCard = React.forwardRef<HTMLDivElement, TripDayCardProps>(({ day, date, title, weather, temp, summary, onOpen, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-center gap-2"><span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Day {day}</span><span className="text-xs text-muted-foreground">{date}</span>{(weather || temp) && <span className="ml-auto inline-flex h-6 items-center rounded-full bg-muted px-2 text-xs font-medium text-foreground">{weather}{weather && temp && " \u00b7 "}{temp}</span>}</div>
    <p className="m-0 mt-1 text-base font-bold text-foreground">{label ?? title}</p>
    {summary && <p className="m-0 mt-0.5 text-xs text-muted-foreground">{summary}</p>}
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open day ${day}, ${title}`} className="mt-2 h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open day</button>}
  </div>
));
TripDayCard.displayName = "TripDayCard";
