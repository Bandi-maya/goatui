"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IntegrationLogo {
  id: string;
  name: string;
  /** Logo mark (SVG/img). Rendered grayscale until hover. */
  logo: React.ReactNode;
  href?: string;
}

export interface IntegrationGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  description?: string;
  integrations?: IntegrationLogo[];
}

/** Migration of gallery integrations-1 (goat-blocks): trusted-by logo grid with grayscale-to-color hover. */
export const IntegrationGrid = React.forwardRef<HTMLElement, IntegrationGridProps>(function IntegrationGrid(
  { className, title = "Trusted by many", description, integrations = [], ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-lg">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
          {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {integrations.map((it) => {
            const cell = (
              <>
                <span className="sr-only">{it.name}</span>
                <span aria-hidden className="grid place-content-center grayscale transition-[filter] duration-200 group-hover:grayscale-0">{it.logo}</span>
              </>
            );
            return (
              <li key={it.id} className="bg-muted">
                {it.href ? (
                  <a href={it.href} className="group grid aspect-video place-content-center p-4">{cell}</a>
                ) : (
                  <div className="group grid aspect-video place-content-center p-4">{cell}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
});
