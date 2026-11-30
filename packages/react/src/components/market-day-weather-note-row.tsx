"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MarketDayWeatherNoteRowProps extends Base {
  /** Forecast words, for example "Light rain after 11 am". */
  forecast: string;
  /** Temperature text, for example "14 C". */
  temperature?: string;
  /** Advice for stallholders and shoppers. */
  advice?: string;
}

/** Market day weather note row. Forecast in words with optional advice. */
export const MarketDayWeatherNoteRow = React.forwardRef<HTMLDivElement, MarketDayWeatherNoteRowProps>(({ forecast, temperature, advice, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? forecast}</p>
        {advice && <p className="m-0 break-words text-xs text-muted-foreground">{advice}</p>}
      </div>
      {temperature && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">{temperature}</span>}
    </div>
  );
});
MarketDayWeatherNoteRow.displayName = "MarketDayWeatherNoteRow";
