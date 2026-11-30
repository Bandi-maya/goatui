"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What the class needs to know before snacks come out. */
export interface SnackAllergyNoteRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave"> {
  childName?: string;
  allergies?: string[];
  teacherName?: string;
  onSave?: (allergies: string[]) => void;
}

const ALLERGY_OPTIONS = ["Nuts", "Dairy", "Gluten", "Egg"];

export const SnackAllergyNoteRow = React.forwardRef<HTMLDivElement, SnackAllergyNoteRowProps>(
  function SnackAllergyNoteRow(
    {
      className,
      childName = "Sample Child",
      allergies = ["Nuts"],
      teacherName = "Sample Teacher",
      onSave,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState<string[]>(allergies);
    const [saved, setSaved] = React.useState(false);

    const toggle = (a: string) => {
      setSaved(false);
      setSelected((cur) =>
        cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a]
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Snack allergy note</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{childName}'s class</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Allergies">
          {ALLERGY_OPTIONS.map((a) => {
            const on = selected.includes(a);
            return (
              <button
                key={a}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  on
                    ? "border-destructive/40 bg-destructive/10 text-destructive"
                    : "border-border bg-transparent text-muted-foreground hover:bg-muted"
                )}
              >
                {a}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            setSaved(true);
            onSave?.(selected);
          }}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
        >
          Save note
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? `On file with ${teacherName} and the school nurse.`
            : `${selected.length === 0 ? "No allergies" : selected.join(", ")} noted so far.`}
        </p>
      </div>
    );
  }
);

export default SnackAllergyNoteRow;
