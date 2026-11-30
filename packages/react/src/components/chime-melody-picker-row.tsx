"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

const DEFAULT_MELODIES = ["Classic ding-dong", "Westminster", "Soft chime", "Festival bells"];

/** Pick the doorbell melody; the preview plays on the hallway chime. */
export interface ChimeMelodyPickerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  chimeLabel?: string;
  melodies?: string[];
  defaultMelody?: string;
  onChange?: (melody: string) => void;
}

export const ChimeMelodyPickerRow = React.forwardRef<
  HTMLDivElement,
  ChimeMelodyPickerRowProps
>(function ChimeMelodyPickerRow(
  {
    className,
    chimeLabel = "Hallway chime",
    melodies = DEFAULT_MELODIES,
    defaultMelody = "Classic ding-dong",
    onChange,
    ...props
  },
  ref
) {
  const [selected, setSelected] = React.useState(defaultMelody);
  const [previewing, setPreviewing] = React.useState<string | null>(null);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-sm font-medium text-foreground">Doorbell melody</p>
      <p className="mt-0.5 text-xs text-muted-foreground">Plays on the {chimeLabel}.</p>
      <div role="radiogroup" aria-label="Doorbell melody" className="mt-3 flex flex-wrap gap-1.5">
        {melodies.map((melody) => {
          const active = melody === selected;
          return (
            <button
              key={melody}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setSelected(melody);
                onChange?.(melody);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border bg-transparent px-2.5 py-1 text-xs font-medium transition-colors",
                active
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50"
              )}
            >
              {melody}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        aria-pressed={previewing !== null}
        onClick={() => setPreviewing(previewing ? null : selected)}
        className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
      >
        <BellIcon className="h-3 w-3" />
        {previewing ? `Playing ${previewing} on the ${chimeLabel}` : "Preview"}
      </button>
    </div>
  );
});

export default ChimeMelodyPickerRow;
