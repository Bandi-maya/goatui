"use client";

import * as React from "react";
import { useCopy } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface SpacingScaleProps {
  /** Steps in px. Default 4, 8, 12, 16, 24, 32, 48, 64. */
  steps?: readonly number[];
  className?: string;
}

/** Visual spacing scale. Each row is a button that copies its value. */
function SpacingScale({ steps = [4, 8, 12, 16, 24, 32, 48, 64], className }: SpacingScaleProps) {
  const { copied, copy } = useCopy();
  return (
    <ul aria-label="Spacing scale" className={cn("space-y-1", className)}>
      {steps.map((px) => (
        <li key={px}>
          <button type="button" aria-label={`Copy ${px}px`} onClick={() => copy(`${px}px`)} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="w-24 font-mono text-xs text-muted-foreground tabular-nums">{copied === `${px}px` ? "Copied" : `${px}px · ${px / 4}`}</span>
            <span aria-hidden="true" className="h-3 rounded bg-primary" style={{ width: px }} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export { SpacingScale };
