"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MoodWordPickerProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Five words, lowest first. */
  words?: readonly [string, string, string, string, string];
  /** Chosen level from 1 to 5. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (level: number) => void;
  legend?: string;
}

const WORDS = ["Low", "Down", "Okay", "Good", "Great"] as const;

/** A mood picker made of five words, not faces. Each choice carries a small five step meter so the level reads without colour, and the chosen word is filled. It is a radio group with arrow key support. */
const MoodWordPicker = React.forwardRef<HTMLFieldSetElement, MoodWordPickerProps>(({ words = WORDS, value, defaultValue, onValueChange, legend = "How is your mood?", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner, name = React.useId();
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="grid grid-cols-5 gap-1.5">
        {words.map((w, i) => (
          <label key={w} className="block">
            <input type="radio" name={name} checked={cur === i + 1} onChange={() => { setInner(i + 1); onValueChange?.(i + 1); }} className="peer sr-only" />
            <span className="flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-border px-0.5 text-xs font-semibold text-foreground hover:border-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
              <span aria-hidden className="flex items-end gap-0.5">{[0, 1, 2, 3, 4].map((k) => <span key={k} className={cn("w-1 rounded-sm", k < i + 1 ? "bg-current" : "bg-current opacity-25")} style={{ height: 4 + k * 3 }} />)}</span>
              {w}
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{cur ? `Logged as ${words[cur - 1].toLowerCase()}, ${cur} of 5.` : "Nothing chosen yet."}</p>
    </fieldset>
  );
});
MoodWordPicker.displayName = "MoodWordPicker";

export { MoodWordPicker };
