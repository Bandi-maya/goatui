"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { WeaveArt } from "./gallery-art";

export interface Weave {
  /** Weave name. */
  name: string;
  /** State or region. */
  state?: string;
  /** Motif chip. */
  motif?: string;
  /** Loom chip. */
  loom?: string;
}

export interface HandloomWeavesGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Weaves; art cycles every 6 entries. */
  weaves: readonly Weave[];
  /** Header title, e.g. "Weaves of the handloom map". */
  title?: string;
  /** Header subtitle; defaults to "<n> traditions, one per region". */
  subtitle?: string;
}

/** Regional weaves with loom badges. */
const HandloomWeavesGallery = React.forwardRef<HTMLElement, HandloomWeavesGalleryProps>(
  ({ weaves, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Handloom weaves gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {subtitle ?? `${weaves.length} traditions, one per region`}
            </p>
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {weaves.map((w, i) => (
            <figure key={w.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <WeaveArt kind={i} />
              <figcaption className="px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-xs font-bold text-foreground">{w.name}</span>
                  {w.state ? <span className="shrink-0 text-[10px] text-muted-foreground">{w.state}</span> : null}
                </div>
                {w.motif || w.loom ? (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {w.motif ? (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{w.motif}</span>
                    ) : null}
                    {w.loom ? (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{w.loom}</span>
                    ) : null}
                  </div>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }
);
HandloomWeavesGallery.displayName = "HandloomWeavesGallery";

export { HandloomWeavesGallery };
