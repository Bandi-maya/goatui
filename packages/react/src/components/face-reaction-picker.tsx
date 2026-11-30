"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface FaceReactionPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled score from 1 to 5. 0 means none. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  labels?: [string, string, string, string, string];
}

const mouths = ["M8 17q4-4 8 0", "M8 16.500q4-2 8 0", "M8 16h8", "M8 15q4 2.500 8 0", "M7.500 14q4.500 5 9 0"];
const tint = ["text-red-500", "text-orange-500", "text-amber-500", "text-lime-600", "text-emerald-500"];

/** Five drawn faces from unhappy to happy. The chosen face fills, the others stay as outlines, and its word shows under the row. */
const FaceReactionPicker = React.forwardRef<HTMLDivElement, FaceReactionPickerProps>(({ value, defaultValue = 0, onValueChange, labels = ["Awful", "Poor", "Okay", "Good", "Great"], className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue, onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent, i: number) => { const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0; if (!d) return; e.preventDefault(); const n = Math.min(Math.max(i + d, 0), 4); setV(n + 1); refs.current[n]?.focus(); };
  return (
    <div ref={ref} className={cn("inline-flex max-w-full flex-col items-center gap-2", className)} {...props}>
      <div role="radiogroup" aria-label="How was it?" className="flex max-w-full gap-1">
        {labels.map((l, i) => {
          const on = v === i + 1;
          return (
            <button key={l} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} aria-label={l} tabIndex={on || (!v && i === 0) ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setV(i + 1)}
              className={cn("inline-flex h-12 w-12 items-center justify-center rounded-full transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-muted" : "[@media(hover:hover)]:hover:bg-muted/60")}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden className={cn(on ? tint[i] : "text-muted-foreground", on && "motion-safe:scale-110", "transition-transform duration-150")}>
                <circle cx="12" cy="12" r="10" fill={on ? "currentColor" : "none"} fillOpacity={on ? 0.18 : 0} /><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" /><path d={mouths[i]} />
              </svg>
            </button>
          );
        })}
      </div>
      <span aria-hidden className="h-5 text-sm font-medium text-foreground">{v ? labels[v - 1] : ""}</span>
    </div>
  );
});
FaceReactionPicker.displayName = "FaceReactionPicker";
export { FaceReactionPicker };
