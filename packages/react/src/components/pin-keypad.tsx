"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface PinKeypadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called when the last digit is entered. */
  onComplete?: (value: string) => void;
  hasError?: boolean;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "back"] as const;

/** On-screen number pad with PIN dots. Hardware number keys and Backspace work too. */
const PinKeypad = React.forwardRef<HTMLDivElement, PinKeypadProps>(({ length = 4, value, defaultValue = "", onValueChange, onComplete, hasError, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const push = (d: string) => {
    if (v.length >= length) return;
    const n = v + d;
    setV(n);
    if (n.length === length) onComplete?.(n);
  };
  const back = () => setV(v.slice(0, -1));
  return (
    <div
      ref={ref}
      role="group"
      aria-label="PIN entry"
      onKeyDown={(e) => {
        if (/^\d$/.test(e.key)) push(e.key);
        else if (e.key === "Backspace") back();
      }}
      className={cn("inline-flex flex-col items-center gap-5", className)}
      {...props}
    >
      <div role="status" aria-label={`${v.length} of ${length} digits entered`} className="flex gap-3">
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden className={cn("size-3.5 rounded-full border transition-colors", i < v.length ? "border-primary bg-primary" : hasError ? "border-destructive" : "border-border")} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {KEYS.map((k, i) =>
          k === "" ? (
            <span key={i} />
          ) : (
            <button
              key={k}
              type="button"
              aria-label={k === "back" ? "Delete last digit" : k}
              onClick={() => (k === "back" ? back() : push(k))}
              className="grid size-14 place-items-center rounded-full border border-border bg-card text-lg font-medium text-foreground transition-transform hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-90"
            >
              {k === "back" ? <span aria-hidden>{"\u232b"}</span> : k}
            </button>
          )
        )}
      </div>
    </div>
  );
});
PinKeypad.displayName = "PinKeypad";
export { PinKeypad };
