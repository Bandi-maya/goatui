"use client";

import * as React from "react";
import { paper } from "../lib/doc-kit";
import { cn } from "../lib/utils";

export interface ReportCoverProps {
  title: string;
  subtitle?: string;
  author?: string;
  date?: string;
  /** Short label such as a department or confidentiality level. */
  label?: string;
  /** Page aspect, width over height. Default A4 (0.707). */
  aspect?: number;
  className?: string;
}

/** Report cover page with title block and meta line. Uses the primary token for the accent bar. */
function ReportCover({ title, subtitle, author, date, label, aspect = 0.707, className }: ReportCoverProps) {
  return (
    <section aria-label="Report cover" className={cn("mx-auto flex w-full max-w-md flex-col justify-between rounded-lg p-10", paper, className)} style={{ aspectRatio: String(aspect) }}>
      <div>
        <span aria-hidden="true" className="block h-1.5 w-16 rounded-full bg-primary" />
        {label && <p className="mt-6 text-xs font-semibold tracking-widest text-muted-foreground uppercase">{label}</p>}
        <h1 className="mt-3 text-4xl leading-tight font-bold text-balance">{title}</h1>
        {subtitle && <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>}
      </div>
      <footer className="text-sm text-muted-foreground">{author && <p className="font-semibold">{author}</p>}{date && <p>{date}</p>}</footer>
    </section>
  );
}

export { ReportCover };
