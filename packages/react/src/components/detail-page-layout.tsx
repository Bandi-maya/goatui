"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface DetailPageMeta {
  label: React.ReactNode;
  value: React.ReactNode;
}

export interface DetailPageLayoutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  breadcrumbs?: { label: string; href?: string }[];
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  meta?: DetailPageMeta[];
  children?: React.ReactNode;
}

/** Detail page layout (gallery detail blocks generalized): breadcrumbs, header with actions, meta grid, content. */
export const DetailPageLayout = React.forwardRef<HTMLDivElement, DetailPageLayoutProps>(function DetailPageLayout(
  { className, breadcrumbs = [], title, description, actions, meta = [], children, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="px-4 pt-4 sm:px-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            {breadcrumbs.map((b, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {b.href ? (
                  <a href={b.href} className={cn("transition-colors hover:text-foreground", FOCUS_RING)}>{b.label}</a>
                ) : (
                  <span aria-current="page" className="text-foreground">{b.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-foreground sm:text-xl">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {meta.length > 0 && (
        <dl className="grid grid-cols-2 gap-4 border-b border-border px-4 py-4 sm:grid-cols-4 sm:px-6">
          {meta.map((m, i) => (
            <div key={i}>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{m.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-foreground">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="px-4 py-6 sm:px-6">{children}</div>
    </div>
  );
});
