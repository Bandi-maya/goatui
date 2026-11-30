"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GuestAllergy {
  name: string;
  /** Severe allergies get a solid chip and the word Severe. */
  severe?: boolean;
}

export interface GuestAllergyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Child's name. */
  guest: string;
  allergies: readonly GuestAllergy[];
  /** A short note for the host. */
  note?: string;
}

/** An allergy notes per guest row. The child and a list of allergy chips: severe ones are solid with the word Severe, the others plain. With none it says No allergies told. An optional note sits beneath. */
const GuestAllergyRow = React.forwardRef<HTMLDivElement, GuestAllergyRowProps>(({ guest, allergies, note, className, ...props }, ref) => {
  const severe = allergies.some((a) => a.severe);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", severe ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{guest}</p>
        {severe && <span className="flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3l8 14H2zM10 8v4M10 14.5v.5" /></svg>Check before serving</span>}
      </div>
      {allergies.length === 0 ? <p className="mt-1 text-xs text-muted-foreground">No allergies told</p> : (
        <ul className="mt-2 flex flex-wrap gap-1.5">{allergies.map((a) => <li key={a.name} className={cn("rounded-md border-2 px-2 py-0.5 text-xs font-semibold", a.severe ? "border-foreground bg-foreground text-background" : "border-border bg-muted text-foreground")}>{a.severe ? `Severe: ${a.name}` : a.name}</li>)}</ul>
      )}
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
GuestAllergyRow.displayName = "GuestAllergyRow";

export { GuestAllergyRow };
