"use client";

import * as React from "react";
import { ChoiceGroup } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface FontPairing {
  id: string;
  label: string;
  /** CSS font-family for headings. */
  heading: string;
  /** CSS font-family for body text. */
  body: string;
}

const DEFAULT_PAIRS: readonly FontPairing[] = [
  { id: "serif-sans", label: "Serif and sans", heading: "Georgia, 'Times New Roman', serif", body: "system-ui, sans-serif" },
  { id: "sans-sans", label: "Sans only", heading: "system-ui, sans-serif", body: "system-ui, sans-serif" },
  { id: "mono-sans", label: "Mono and sans", heading: "ui-monospace, 'SF Mono', Menlo, monospace", body: "system-ui, sans-serif" },
];

export interface FontPairingCardProps {
  pairings?: readonly FontPairing[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string, pairing: FontPairing) => void;
  /** Heading shown in the preview. */
  sampleHeading?: string;
  sampleBody?: string;
  className?: string;
}

/** Pick a heading and body font pairing and see it applied to a sample. */
function FontPairingCard({ pairings = DEFAULT_PAIRS, value, defaultValue, onValueChange, sampleHeading = "Build with care", sampleBody = "Good type makes long pages easy to read and short ones easy to scan.", className }: FontPairingCardProps) {
  const [inner, setInner] = React.useState(defaultValue ?? pairings[0]?.id);
  const cur = value ?? inner;
  const p = pairings.find((x) => x.id === cur) ?? pairings[0];
  return (
    <div className={cn("max-w-md space-y-3", className)}>
      <ChoiceGroup label="Font pairing" value={cur} options={pairings.map((x) => ({ value: x.id, label: x.label }))} onChange={(id) => { if (value === undefined) setInner(id); const f = pairings.find((x) => x.id === id); if (f) onValueChange?.(id, f); }} />
      {p && (
        <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground" aria-live="polite">
          <h3 className="text-2xl font-bold" style={{ fontFamily: p.heading }}>{sampleHeading}</h3>
          <p className="mt-2 text-sm text-muted-foreground" style={{ fontFamily: p.body }}>{sampleBody}</p>
        </div>
      )}
    </div>
  );
}

export { FontPairingCard };
