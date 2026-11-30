"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ExerciseCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  /** Muscle groups, e.g. ["Chest", "Triceps"]. */
  muscles?: string[];
  /** Prescription, e.g. "4 sets x 8 reps". */
  prescription?: string;
  imageUrl?: string;
  onSelect?: () => void;
}

/** Exercise card: movement name with muscle tags, prescription and a select action. */
export const ExerciseCard = React.forwardRef<HTMLDivElement, ExerciseCardProps>(function ExerciseCard(
  { className, name, muscles, prescription, imageUrl, onSelect, ...props }, ref
) {
  const body = (
    <>
      {imageUrl && <img alt="" src={imageUrl} className="h-28 w-full rounded-t-xl bg-muted object-cover" />}
      <div className="p-3.5">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        {prescription && <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{prescription}</p>}
        {muscles && muscles.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {muscles.map((m) => (
              <span key={m} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{m}</span>
            ))}
          </div>
        )}
      </div>
    </>
  );
  const cls = cn("block w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card text-left text-card-foreground", className);
  if (onSelect) {
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onSelect} className={cn(cls, "transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {body}
      </button>
    );
  }
  return (
    <div ref={ref} className={cls} {...props}>
      {body}
    </div>
  );
});
