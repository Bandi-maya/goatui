"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DocsPageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** e.g. "New" or version badge. */
  badge?: string;
}

/** Docs page header: eyebrow, title, description, optional badge. */
export const DocsPageHeader = React.forwardRef<HTMLElement, DocsPageHeaderProps>(function DocsPageHeader(
  { className, eyebrow, title, description, badge, ...props }, ref
) {
  return (
    <header ref={ref} className={cn("w-full border-b border-border pb-8", className)} {...props}>
      {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
        {badge && <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">{badge}</span>}
      </div>
      {description && <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">{description}</p>}
    </header>
  );
});
