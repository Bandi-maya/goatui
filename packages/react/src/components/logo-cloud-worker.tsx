"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LogoCloudItemWorker {
  name: string;
  href?: string;
}

export interface LogoCloudPropsWorker extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** Small line above the wall, e.g. "Used by teams at". */
  label?: string;
  items?: LogoCloudItemWorker[];
}

/** Wordmark logo wall: company names in a hairline grid. */
const LogoCloudWorker = React.forwardRef<HTMLElement, LogoCloudPropsWorker>(
  ({ className, "aria-label": ariaLabel, label, items = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        {label && <p className="text-center text-sm text-muted-foreground">{label}</p>}
        <ul className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 sm:mt-6 lg:grid-cols-4">
          {items.map((it) => {
            const cell = cn(
              "grid min-h-14 place-items-center break-words bg-card px-3 text-center text-sm font-semibold tracking-tight text-muted-foreground transition-colors duration-150 hover:text-foreground sm:min-h-20 sm:text-base",
              it.href && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            );
            return (
              <li key={it.name}>
                {it.href ? (
                  <a href={it.href} className={cell}>
                    {it.name}
                  </a>
                ) : (
                  <span className={cell}>{it.name}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  )
);
LogoCloudWorker.displayName = "LogoCloudWorker";

export { LogoCloudWorker };
