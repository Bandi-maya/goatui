"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassTestimonialCardProps extends Omit<GlassPanelProps, "children"> {
  quote: string;
  name: string;
  role?: string;
  /** Star rating from 0 to 5. */
  rating?: number;
}

/** Customer quote on a liquid glass lens with an accessible star rating. */
const GlassTestimonialCard = React.forwardRef<HTMLDivElement, GlassTestimonialCardProps>(({ quote, name, role, rating, height = 270, className, ...props }, ref) => {
  const initials = name.split(/\s+/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  const stars = rating === undefined ? 0 : Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <GlassPanel ref={ref} height={height} className={cn("max-w-md", className)} {...props}>
      <figure className="w-full text-left">
        <blockquote className="text-sm leading-relaxed">{quote}</blockquote>
        <figcaption className="mt-3 flex items-center gap-3">
          <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">{initials}</span>
          <span className="min-w-0 flex-1">
            <strong className="block truncate text-sm font-semibold">{name}</strong>
            {role && <small className="block truncate text-xs text-white/80">{role}</small>}
          </span>
          {rating !== undefined && (
            <span role="img" aria-label={`${stars} out of 5 stars`} className="shrink-0 text-sm tracking-tight">
              {"★".repeat(stars)}
              <span className="text-white/40">{"★".repeat(5 - stars)}</span>
            </span>
          )}
        </figcaption>
      </figure>
    </GlassPanel>
  );
});
GlassTestimonialCard.displayName = "GlassTestimonialCard";

export { GlassTestimonialCard };
