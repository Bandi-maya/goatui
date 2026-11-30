"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassFooterColumn {
  heading: string;
  links: readonly { label: string; href: string }[];
}

export interface GlassFooterProps extends Omit<GlassPanelProps, "children"> {
  brand: string;
  tagline?: string;
  columns: readonly GlassFooterColumn[];
  /** Bottom line, for example a copyright. */
  legal?: string;
}

/** Site footer on a glass lens: brand, link columns and a legal line. */
const GlassFooter = React.forwardRef<HTMLDivElement, GlassFooterProps>(({ brand, tagline, columns, legal, height, className, ...props }, ref) => (
  <GlassPanel ref={ref} height={height ?? 300} radius={20} className={cn("w-full", className)} {...props}>
    <footer className="w-full text-left text-white">
      <strong className="text-base">{brand}</strong>
      {tagline && <p className="mt-1 max-w-xs text-sm text-white/80">{tagline}</p>}
      <nav aria-label="Footer" className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {columns.map((c) => (
          <div key={c.heading}>
            <h4 className="text-sm font-semibold">{c.heading}</h4>
            <ul className="mt-1">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="inline-flex min-h-11 items-center text-sm text-white/80 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      {legal && <p className="mt-2 text-xs text-white/70">{legal}</p>}
    </footer>
  </GlassPanel>
));
GlassFooter.displayName = "GlassFooter";

export { GlassFooter };
