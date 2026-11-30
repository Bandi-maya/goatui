"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PartyThemeCardProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Theme name. */
  theme: string;
  /** One line about it. */
  note: string;
  /** Age range text, for example Ages 4 to 7. */
  ages: string;
  /** Chosen state. */
  chosen?: boolean;
}

/** A party theme pick card, one radio button. A drawn star mark, the theme, a note and the age range. The chosen card has a heavy border, a tick and the word Chosen. Put several in a radiogroup. */
const PartyThemeCard = React.forwardRef<HTMLButtonElement, PartyThemeCardProps>(({ theme, note, ages, chosen, className, ...props }, ref) => (
  <button ref={ref} type="button" role="radio" aria-checked={!!chosen} className={cn("flex w-full max-w-xs flex-col gap-1 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", chosen ? "border-foreground" : "border-border", className)} {...props}>
    <span className="flex items-center justify-between gap-2">
      <svg aria-hidden viewBox="0 0 20 20" className="h-7 w-7 text-foreground" fill={chosen ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M10 2.5l2.3 4.9 5.2.7-3.8 3.6.9 5.3L10 14.5l-4.6 2.500.9-5.3L2.5 8.1l5.2-.7z" /></svg>
      <span className={cn("flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", chosen ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground")}>{chosen && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{chosen ? "Chosen" : "Pick"}</span>
    </span>
    <span className="text-sm font-semibold text-foreground">{theme}</span>
    <span className="text-xs text-muted-foreground">{note}</span>
    <span className="text-xs font-semibold text-foreground">{ages}</span>
  </button>
));
PartyThemeCard.displayName = "PartyThemeCard";

export { PartyThemeCard };
