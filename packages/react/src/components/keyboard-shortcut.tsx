"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeyboardShortcutProps {
  /** Keys in order, for example ["Ctrl", "K"]. */
  keys: readonly string[];
  /** Spoken description, for example "Open the command palette". */
  label?: string;
  className?: string;
}

/** Key caps for a shortcut. Screen readers hear the keys joined with plus. */
function KeyboardShortcut({ keys, label, className }: KeyboardShortcutProps) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label={label ? `${label}: ${keys.join(" plus ")}` : keys.join(" plus ")} role="group">
      {keys.map((k, i) => (
        <React.Fragment key={`${k}-${i}`}>
          {i > 0 && <span aria-hidden="true" className="text-xs text-muted-foreground">+</span>}
          <kbd aria-hidden="true" className="inline-flex min-w-6 items-center justify-center rounded-md border border-border border-b-2 bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">{k}</kbd>
        </React.Fragment>
      ))}
    </span>
  );
}

export { KeyboardShortcut };
