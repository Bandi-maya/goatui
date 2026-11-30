"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvShieldCheck } from "./privacy-shared";

export interface PrivacyLabel {
  id: string;
  label: string;
  /** good = data-friendly, warn = worth attention. */
  tone?: "good" | "warn" | "neutral";
}

export interface PrivacyLabelChipsProps {
  labels?: PrivacyLabel[];
  title?: string;
  className?: string;
}

const DEFAULT_LABELS: PrivacyLabel[] = [
  { id: "collected", label: "Data collected: usage only", tone: "good" },
  { id: "sold", label: "Data never sold", tone: "good" },
  { id: "location", label: "Precise location used", tone: "warn" },
  { id: "encryption", label: "Encrypted in transit", tone: "neutral" },
];

const TONES: Record<string, string> = {
  good: "border-primary/40 bg-primary/5 text-foreground",
  warn: "border-destructive/40 bg-destructive/5 text-foreground",
  neutral: "border-border bg-muted/40 text-foreground",
};

const PrivacyLabelChips = React.forwardRef<HTMLDivElement, PrivacyLabelChipsProps>(
  ({ labels = DEFAULT_LABELS, title = "Privacy summary", className }, ref) => (
    <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground"><PvShieldCheck /></span>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={title}>
        {labels.map((l) => (
          <li
            key={l.id}
            data-tone={l.tone ?? "neutral"}
            className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium", TONES[l.tone ?? "neutral"])}
          >
            {l.label}
          </li>
        ))}
      </ul>
    </div>
  ),
);
PrivacyLabelChips.displayName = "PrivacyLabelChips";
export { PrivacyLabelChips };
