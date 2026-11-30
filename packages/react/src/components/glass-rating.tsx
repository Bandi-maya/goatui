"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  max?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Accessible name. Default "Rating". */
  label?: string;
  readOnly?: boolean;
}

/** Star rating on a glass lens. Radio group: arrow keys change the value, hover previews it. */
export function GlassRating({ max = 5, value, defaultValue = 0, onValueChange, label = "Rating", readOnly, className, ...props }: GlassRatingProps) {
  const [val, setVal] = useControllable(value, defaultValue, onValueChange);
  const [hover, setHover] = React.useState(0);
  const show = readOnly ? val : hover || val;
  return (
    <GlassSurface radius={16} className={cn("inline-block", className)}>
      <div role="radiogroup" aria-label={label} aria-readonly={readOnly || undefined} className="flex items-center gap-0.5 px-2 py-1" {...props}>
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === val}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            tabIndex={n === (val || 1) ? 0 : -1}
            disabled={readOnly}
            onMouseEnter={() => !readOnly && setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setVal(n)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setVal(Math.min(max, (val || 0) + 1)); }
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setVal(Math.max(1, (val || 2) - 1)); }
            }}
            className={cn("grid min-h-11 min-w-11 place-items-center rounded-full disabled:cursor-default", glassFocus)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className={cn("size-6 transition-colors motion-reduce:transition-none", n <= show ? "fill-white stroke-white" : "fill-transparent stroke-white/50")} strokeWidth="1.4" strokeLinejoin="round">
              <path d="M10 1.8 12.5 7l5.7.5-4.3 3.8 1.3 5.6L10 13.9l-5.2 3-.3-5.7L1 7.5l5.8-.9L10 1.8Z" />
            </svg>
          </button>
        ))}
        <span aria-live="polite" className="pl-2 pr-1 text-xs text-white/70">{val}/{max}</span>
      </div>
    </GlassSurface>
  );
}
