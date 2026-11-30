"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HerbariumArt } from "./gallery-art";

export interface Specimen {
  /** Common name. */
  common: string;
  /** Latin name, shown in mono italic. */
  latin?: string;
  /** Collection place. */
  where?: string;
  /** Collection date. */
  when?: string;
}

export interface HerbariumGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Pressed specimens; art cycles every 4 entries. */
  specimens: readonly Specimen[];
  /** Header title, e.g. "Field notebook". */
  title?: string;
  /** Header subtitle; defaults to "<n> specimens pressed and labeled". */
  subtitle?: string;
}

/** Pressed-specimen cards. */
const HerbariumGallery = React.forwardRef<HTMLElement, HerbariumGalleryProps>(
  ({ specimens, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Herbarium gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {subtitle ?? `${specimens.length} specimens pressed and labeled`}
            </p>
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {specimens.map((s, i) => (
            <figure key={s.latin ?? s.common} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <HerbariumArt kind={i} />
              <figcaption className="border-t border-dashed border-border px-3 py-2.5">
                <span className="block text-xs font-bold text-foreground">{s.common}</span>
                {s.latin ? <span className="mt-0.5 block font-mono text-[10px] italic text-primary">{s.latin}</span> : null}
                {s.where || s.when ? (
                  <span className="mt-1 block text-[10px] text-muted-foreground">
                    {[s.where, s.when].filter(Boolean).join(" · ")}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }
);
HerbariumGallery.displayName = "HerbariumGallery";

export { HerbariumGallery };
