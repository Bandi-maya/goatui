"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CompanyNotesCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  company: string;
  /** One line on what they do. */
  summary: string;
  facts: readonly { label: string; value: string }[];
  /** Questions you want to ask them. */
  questions?: readonly string[];
}

/** A company research notes card. The name and a summary, a fact grid (size, stage, location), and a numbered list of questions to ask them. */
const CompanyNotesCard = React.forwardRef<HTMLDivElement, CompanyNotesCardProps>(({ company, summary, facts, questions, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Company notes</p>
    <p className="mt-1 text-lg font-semibold text-foreground">{company}</p>
    <p className="text-sm text-foreground">{summary}</p>
    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-y border-border py-2">{facts.map((f) => <div key={f.label}><dt className="text-xs text-muted-foreground">{f.label}</dt><dd className="text-sm font-semibold text-foreground">{f.value}</dd></div>)}</dl>
    {questions && questions.length > 0 && <div className="mt-3"><p className="text-sm font-semibold text-foreground">Questions to ask</p><ol className="mt-1 list-decimal pl-5 text-sm text-foreground">{questions.map((q, i) => <li key={i}>{q}</li>)}</ol></div>}
  </div>
));
CompanyNotesCard.displayName = "CompanyNotesCard";

export { CompanyNotesCard };
