"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StatStripItemWorker {
  value: React.ReactNode;
  label: string;
}

export interface StatsStripPropsWorker extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  stats?: StatStripItemWorker[];
  /** Optional media slot rendered beside the stats (image, illustration). */
  media?: React.ReactNode;
}

/** Migration of gallery stats-1 (goat-blocks): heading + stat strip with optional media panel. */
export const StatsStripWorker = React.forwardRef<HTMLElement, StatsStripPropsWorker>(function StatsStripWorker(
  { className, title, description, stats = [], media, ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full text-muted-foreground", className)} {...props}>
      <div className={cn("mx-auto flex max-w-7xl flex-wrap px-4 py-16 sm:px-6 lg:px-8")}>
        <div className={cn("flex flex-wrap content-start", media && "sm:w-2/3 sm:pe-10 lg:w-1/2")}>
          {(title || description) && (
            <div className="mb-6 w-full px-4">
              {title && <h2 className="mb-2 text-xl font-medium text-foreground">{title}</h2>}
              {description && <div className="leading-relaxed">{description}</div>}
            </div>
          )}
          {stats.map((s, i) => (
            <div key={i} className="w-1/2 p-4 sm:w-1/2 lg:w-1/4">
              <p className="text-3xl font-medium tabular-nums text-foreground">{s.value}</p>
              <p className="leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
        {media && <div className="mt-6 w-full overflow-hidden rounded-lg sm:mt-0 sm:w-1/3 lg:w-1/2">{media}</div>}
      </div>
    </section>
  );
});
