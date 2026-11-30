"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GrammarExample { text: string; gloss: string; /** Part of the text to underline. */ mark?: string }

export interface GrammarTipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Rule name. */
  rule: string;
  /** The rule in one or two sentences. */
  explanation: string;
  examples: readonly GrammarExample[];
  /** A common mistake to avoid, optional. */
  mistake?: string;
}

/** A grammar tip. The rule name, a short explanation, examples with the key part underlined and a gloss, and a Watch out line for a common mistake, labelled in words. */
const GrammarTipCard = React.forwardRef<HTMLDivElement, GrammarTipCardProps>(({ rule, explanation, examples, mistake, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Grammar tip</p>
    <p className="mt-1 text-lg font-semibold text-foreground">{rule}</p>
    <p className="mt-1 text-sm text-foreground">{explanation}</p>
    <ul className="mt-3 flex flex-col gap-2">{examples.map((e, i) => { const k = e.mark ? e.text.indexOf(e.mark) : -1; return <li key={i} className="border-l-4 border-foreground pl-3"><p className="text-sm font-semibold text-foreground">{k >= 0 ? <>{e.text.slice(0, k)}<u className="underline-offset-4">{e.mark}</u>{e.text.slice(k + (e.mark?.length ?? 0))}</> : e.text}</p><p className="text-xs text-muted-foreground">{e.gloss}</p></li>; })}</ul>
    {mistake && <p className="mt-3 rounded-md border-2 border-dashed border-foreground p-2 text-sm text-foreground"><span className="font-semibold">Watch out: </span>{mistake}</p>}
  </div>
));
GrammarTipCard.displayName = "GrammarTipCard";

export { GrammarTipCard };
