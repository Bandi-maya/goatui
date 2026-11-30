"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AlphaIndexRailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Letters that have entries. Others are dimmed and skipped. Defaults to all of A-Z. */
  available?: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (letter: string) => void;
  /** Add a "#" entry at the end. */
  hash?: boolean;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** A-Z side index. Tap a letter, slide a finger along the rail to scrub, or use the Up and Down arrow keys. */
const AlphaIndexRail = React.forwardRef<HTMLElement, AlphaIndexRailProps>(
  ({ available, value, defaultValue, onValueChange, hash = false, className, ...props }, ref) => {
    const letters = hash ? [...ALPHABET, "#"] : ALPHABET;
    const ok = (l: string) => !available || available.includes(l);
    const enabled = letters.filter(ok);
    const [inner, setInner] = React.useState(defaultValue ?? enabled[0]);
    const active = value ?? inner;
    const scrubbing = React.useRef(false);

    const pick = (l: string) => {
      if (!ok(l)) return;
      if (value === undefined) setInner(l);
      if (l !== active) onValueChange?.(l);
    };
    const fromPoint = (x: number, y: number) => {
      const el = document.elementFromPoint?.(x, y) as HTMLElement | null;
      const l = el?.closest<HTMLElement>("[data-letter]")?.dataset.letter;
      if (l) pick(l);
    };
    const onKey = (e: React.KeyboardEvent) => {
      const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const i = enabled.indexOf(active);
      const next = enabled[Math.min(Math.max(i + d, 0), enabled.length - 1)];
      if (next) pick(next);
    };

    return (
      <nav
        ref={ref}
        aria-label="Alphabetical index"
        onKeyDown={onKey}
        onPointerDown={(e) => {
          scrubbing.current = true;
          fromPoint(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => scrubbing.current && fromPoint(e.clientX, e.clientY)}
        onPointerUp={() => (scrubbing.current = false)}
        onPointerCancel={() => (scrubbing.current = false)}
        className={cn("inline-flex touch-none select-none flex-col items-center rounded-md border border-border bg-card py-1", className)}
        {...props}
      >
        {letters.map((l) => {
          const on = l === active;
          return (
            <button
              key={l}
              type="button"
              data-letter={l}
              disabled={!ok(l)}
              aria-current={on ? "true" : undefined}
              aria-label={l === "#" ? "Numbers and symbols" : l}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(l)}
              className={cn("flex h-6 w-11 items-center justify-center rounded-sm text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary text-primary-foreground" : ok(l) ? "text-foreground hover:bg-muted" : "text-muted-foreground/40")}
            >
              {l}
            </button>
          );
        })}
      </nav>
    );
  }
);
AlphaIndexRail.displayName = "AlphaIndexRail";

export { AlphaIndexRail };
