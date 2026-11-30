"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronRight } from "../lib/sections";

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  align?: "left" | "center";
  /** Optional trailing link rendered under the copy. */
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

/** Standalone section header with an eyebrow pill, balanced title and an optional chevron link. */
const SectionHeader = React.forwardRef<HTMLElement, SectionHeaderProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, align = "left", actionLabel, actionHref = "#", onActionClick, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className={cn("mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12", align === "center" && "text-center")}>
        {eyebrow && (
          <p className="inline-flex items-center rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className={cn("text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl", eyebrow && "mt-3", align === "center" && "mx-auto max-w-2xl")}>
            {title}
          </h2>
        )}
        {sub && (
          <p className={cn("mt-2 max-w-xl text-sm text-muted-foreground sm:text-base", align === "center" && "mx-auto")}>{sub}</p>
        )}
        {actionLabel && (
          <a
            href={actionHref}
            onClick={onActionClick}
            className="group mt-4 inline-flex min-h-11 items-center gap-1 rounded-lg text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {actionLabel}
            <IconChevronRight size={16} className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          </a>
        )}
      </div>
    </section>
  )
);
SectionHeader.displayName = "SectionHeader";

export { SectionHeader };
