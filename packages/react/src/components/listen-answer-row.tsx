"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ListenAnswerRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Option letter, for example A. */
  letter: string;
  /** Option text. */
  text: string;
  /** Before checking, picked is the only state. After checking, result shows right or wrong. */
  picked?: boolean;
  result?: "right" | "wrong" | "answer";
}

const R = { right: "Correct", wrong: "Wrong", answer: "Right answer" };

/** One answer row in a listening quiz, shown as a radio. A letter box, the text, and after checking a result word with a tick or cross. The right answer is marked when you chose wrong. */
const ListenAnswerRow = React.forwardRef<HTMLButtonElement, ListenAnswerRowProps>(({ letter, text, picked = false, result, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} role="radio" aria-checked={picked} className={cn("flex min-h-12 w-full max-w-md items-center gap-3 rounded-md border-2 px-3 text-left disabled:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", picked || result === "right" || result === "answer" ? "border-foreground" : "border-border", picked && !result && "bg-muted", result === "wrong" && "border-dashed", className)} {...props}>
    <span aria-hidden className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold", (picked || result === "right") ? "bg-foreground text-background" : "text-foreground")}>{letter}</span>
    <span className={cn("min-w-0 flex-1 text-sm text-foreground", result === "wrong" && "line-through")}>{text}</span>
    {result && <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={result === "wrong" ? "M5 5l10 10M15 5L5 15" : "M4 10.5l4 4 8-9"} /></svg>{R[result]}</span>}
  </button>
));
ListenAnswerRow.displayName = "ListenAnswerRow";

export { ListenAnswerRow };
