"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EmptyPageCanvasProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description?: string;
  /** Icon or drawing above the title. Hidden from assistive tech. */
  icon?: React.ReactNode;
  /** Buttons or links under the text. */
  actions?: React.ReactNode;
  /** Minimum height. Default 24rem. Use "100%" inside a sized parent. */
  minHeight?: number | string;
  /** Heading level of the title. Default 2. */
  headingLevel?: 1 | 2 | 3;
}

/** Whole-page placeholder with centered content: a first-run screen, a 404, an empty list. Title is a heading. For a chart-sized placeholder use ChartEmptyState. */
export function EmptyPageCanvas({ title, description, icon, actions, minHeight = "24rem", headingLevel = 2, className, style, ...props }: EmptyPageCanvasProps) {
  const H = `h${headingLevel}` as "h1" | "h2" | "h3";
  return (
    <div className={cn("flex w-full flex-col items-center justify-center gap-4 px-6 py-12 text-center", className)} style={{ minHeight, ...style }} {...props}>
      {icon && <div aria-hidden className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">{icon}</div>}
      <div className="max-w-sm space-y-1.5">
        <H className="text-balance text-lg font-semibold">{title}</H>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center justify-center gap-2">{actions}</div>}
    </div>
  );
}
