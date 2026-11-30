"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BaristaNoteKind = "allergy" | "temperature" | "extra";

export interface BaristaNoteChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  kind: BaristaNoteKind;
  /** The note text. */
  note: string;
  /** Shows a remove button when given. */
  onRemove?: () => void;
}

const W: Record<BaristaNoteKind, string> = { allergy: "Allergy", temperature: "Temperature", extra: "Extra" };
const P: Record<BaristaNoteKind, string> = { allergy: "M10 3l8 14H2zM10 8v4M10 14.5v.5", temperature: "M8 3a2 2 0 014 0v8a4 4 0 11-4 0z", extra: "M10 4v12M4 10h12" };

/** A barista note chip. A kind icon and label (Allergy, Temperature, Extra) with the note text. Allergy notes get a heavy border so they stand out without colour. An optional remove button. */
const BaristaNoteChip = React.forwardRef<HTMLSpanElement, BaristaNoteChipProps>(({ kind, note, onRemove, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm text-foreground", kind === "allergy" ? "border-foreground bg-card" : "border-border bg-muted", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={P[kind]} /></svg>
    <span><span className="font-semibold">{W[kind]}:</span> {note}</span>
    {onRemove && <button type="button" aria-label={`Remove note: ${note}`} onClick={onRemove} className="-mr-1 ml-0.5 inline-flex h-6 w-6 items-center justify-center rounded-sm hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
  </span>
));
BaristaNoteChip.displayName = "BaristaNoteChip";

export { BaristaNoteChip };
