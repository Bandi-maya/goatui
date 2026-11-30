"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface MoodOption {
  id: string;
  label: string;
  face: string;
}

export interface MoodPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  moods?: readonly MoodOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  title?: string;
}

const defaultMoods: readonly MoodOption[] = [
  { id: "rough", label: "Rough", face: "😞" },
  { id: "low", label: "Low", face: "🙁" },
  { id: "okay", label: "Okay", face: "😐" },
  { id: "good", label: "Good", face: "🙂" },
  { id: "great", label: "Great", face: "😄" },
];

/** A single-choice mood scale. Arrow keys move and select. */
const MoodPicker = React.forwardRef<HTMLDivElement, MoodPickerProps>(({ moods = defaultMoods, value, defaultValue = null, onValueChange, title = "How are you feeling?", className, ...props }, ref) => {
  const [v, setV] = useControllable<string | null>(value, defaultValue, onValueChange);
  const titleId = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const idx = moods.findIndex((m) => m.id === v);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const j = e.key === "ArrowRight" ? (i + 1) % moods.length : e.key === "ArrowLeft" ? (i - 1 + moods.length) % moods.length : -1;
    if (j >= 0) {
      e.preventDefault();
      setV(moods[j].id);
      refs.current[j]?.focus();
    }
  };
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <strong id={titleId} className="text-sm">{title}</strong>
      <div role="radiogroup" aria-labelledby={titleId} className="mt-3 flex justify-between gap-1">
        {moods.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={m.id === v}
            tabIndex={m.id === v || (idx === -1 && i === 0) ? 0 : -1}
            onClick={() => setV(m.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn("flex min-h-11 flex-1 flex-col items-center gap-1 rounded-xl border px-1 py-2 transition-[background-color,transform] active:scale-[0.96]", focusRing, m.id === v ? "border-primary bg-primary/10" : "border-transparent hover:bg-muted")}
          >
            <span aria-hidden="true" className="text-2xl leading-none">{m.face}</span>
            <span className="text-[11px] text-muted-foreground">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
});
MoodPicker.displayName = "MoodPicker";

export { MoodPicker };
