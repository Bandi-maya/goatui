"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LicenceScope = "personal" | "web" | "commercial";

export interface LicenceUsageNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Licence scope. */
  scope: LicenceScope;
  /** Licence length text, for example 2 years. */
  term: string;
  /** Extra note text. */
  note?: string;
}

const L: Record<LicenceScope, { word: string; allowed: string; not: string; cls: string }> = {
  personal: { word: "Personal use", allowed: "Prints, albums, social posts about the shoot", not: "Selling, ads or products", cls: "border-success" },
  web: { word: "Web and social use", allowed: "Website, portfolio and social media", not: "Print ads and resale", cls: "border-primary" },
  commercial: { word: "Commercial use", allowed: "Ads, packaging and marketing within the term", not: "Resale of the images themselves", cls: "border-warning" },
};

/** A licence usage note row. The scope in words, the term, a line for what is allowed and a line for what is not, and an optional note. A commercial licence gets a warning frame to remind the client the term ends. */
const LicenceUsageNoteRow = React.forwardRef<HTMLDivElement, LicenceUsageNoteRowProps>(({ scope, term, note, className, ...props }, ref) => (
  <div ref={ref} role="note" className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", L[scope].cls, className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{L[scope].word}</p><p className="text-xs text-muted-foreground">Term: {term}</p></div>
    <p className="mt-1.5 text-xs text-foreground"><span className="font-semibold">Allowed:</span> {L[scope].allowed}</p>
    <p className="text-xs text-foreground"><span className="font-semibold">Not allowed:</span> {L[scope].not}</p>
    {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
  </div>
));
LicenceUsageNoteRow.displayName = "LicenceUsageNoteRow";

export { LicenceUsageNoteRow };
