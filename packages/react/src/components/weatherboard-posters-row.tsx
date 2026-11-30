"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardPostersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Posters entries, each with its count. */
  kinds: WeatherboardPoster[];
}

export interface WeatherboardPoster {
  id: string;
  /** Category as written, such as Events. */
  label: string;
  /** Notices in that category. */
  notices: number;
}

/** A posters row. A sheet mark for each category with its notice count, the largest solid, and a line in words (Posters 3 categories, 12 notices, most Events). Counts are props from the board, display only, nothing is advised. */
const WeatherboardPostersRow = React.forwardRef<HTMLDivElement, WeatherboardPostersRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, x) => a + x.notices, 0);
  const top = Math.max(0, ...kinds.map((x) => x.notices));
  const most = kinds.find((x) => x.notices === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{kinds.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M5 3h14v18H5zM8 8h8M8 12h8" /></svg><span>{x.notices}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Posters none posted" : `Posters ${kinds.length} ${kinds.length === 1 ? "category" : "categories"}, ${total} ${total === 1 ? "notice" : "notices"}, most ${most.label}`}</p>
    </div>
  );
});
WeatherboardPostersRow.displayName = "WeatherboardPostersRow";

export { WeatherboardPostersRow };
