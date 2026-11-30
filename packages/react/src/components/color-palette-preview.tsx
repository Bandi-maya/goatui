"use client";

import * as React from "react";
import { useCopy } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface PaletteSwatch {
  /** CSS variable name without var(), for example --goat-primary. */
  token: string;
  label: string;
}

export interface ColorPalettePreviewProps {
  swatches: readonly PaletteSwatch[];
  className?: string;
}

/** Grid of live token swatches. Colors come from the token itself, so theme changes show at once. Click copies the variable. */
function ColorPalettePreview({ swatches, className }: ColorPalettePreviewProps) {
  const { copied, copy } = useCopy();
  return (
    <ul aria-label="Color palette" className={cn("grid grid-cols-2 gap-2 sm:grid-cols-4", className)}>
      {swatches.map((s) => (
        <li key={s.token}>
          <button type="button" onClick={() => copy(`var(${s.token})`)} aria-label={`Copy ${s.token}`} className="w-full rounded-2xl border border-border bg-card p-2 text-left transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span aria-hidden="true" className="block h-14 rounded-xl border border-border" style={{ background: `hsl(var(${s.token}))` }} />
            <span className="mt-1 block text-sm font-medium text-card-foreground">{s.label}</span>
            <span className="block font-mono text-xs text-muted-foreground">{copied === `var(${s.token})` ? "Copied" : s.token}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export { ColorPalettePreview };
