"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionCtas, type SectionCta } from "../lib/sections";

export interface CtaBannerPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
  /** Align the panel copy. Default "center". */
  align?: "left" | "center";
}

/** Filled primary panel call-to-action with inverse buttons. */
const CtaBannerPanel = React.forwardRef<HTMLElement, CtaBannerPanelProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, primaryCta, secondaryCta, align = "center", ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className={cn("rounded-2xl bg-primary px-5 py-10 text-primary-foreground sm:px-10 sm:py-14", align === "center" && "text-center")}>
          {eyebrow && <p className="text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/70">{eyebrow}</p>}
          {title && (
            <h2 className={cn("text-balance text-2xl font-semibold tracking-tight sm:text-3xl", eyebrow && "mt-2", align === "center" && "mx-auto max-w-2xl")}>
              {title}
            </h2>
          )}
          {sub && (
            <p className={cn("mt-3 max-w-xl text-sm text-primary-foreground/80 sm:text-base", align === "center" && "mx-auto")}>{sub}</p>
          )}
          <SectionCtas primary={primaryCta} secondary={secondaryCta} inverse center={align === "center"} className="mt-6" />
        </div>
      </div>
    </section>
  )
);
CtaBannerPanel.displayName = "CtaBannerPanel";

export { CtaBannerPanel };
