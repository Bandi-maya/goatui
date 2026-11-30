"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PageBreadcrumb { label: string; href?: string }

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The last item is the current page. */
  breadcrumbs?: PageBreadcrumb[];
  /** Buttons on the right (or below on narrow screens). */
  actions?: React.ReactNode;
  /** Slot under the title, such as tabs or status chips. */
  meta?: React.ReactNode;
  /** Heading level of the title. Default 1. */
  headingLevel?: 1 | 2 | 3;
}

/** Top of a page: breadcrumb trail, title (a heading), description and actions. The trail is a nav with an ordered list and aria-current on the last item. Long titles wrap; actions drop below on narrow screens. */
export function PageHeader({ title, description, breadcrumbs, actions, meta, headingLevel = 1, className, ...props }: PageHeaderProps) {
  const H = `h${headingLevel}` as "h1" | "h2" | "h3";
  return (
    <header className={cn("space-y-3 border-b border-border pb-4", className)} {...props}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            {breadcrumbs.map((b, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <li key={`${b.label}-${i}`} className="flex items-center gap-1">
                  {last || !b.href ? <span aria-current={last ? "page" : undefined} className={cn(last && "font-medium text-foreground")}>{b.label}</span> : <a href={b.href} className="inline-flex min-h-8 items-center rounded px-1 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring">{b.label}</a>}
                  {!last && <span aria-hidden>/</span>}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <H className="text-balance text-2xl font-semibold tracking-tight">{title}</H>
          {description && <p className="max-w-prose text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {meta}
    </header>
  );
}
