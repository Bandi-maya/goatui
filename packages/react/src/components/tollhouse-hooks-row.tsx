"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseHooksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Key hooks with a key on them. */
  used: number;
  /** Hooks on the board. */
  hooks: number;
}


/** A key board row. A hook for each place on the board, with a key hanging from it for a hook in use and a bare hook for a free one, and a line in words (Hooks 4 of 6 in use). Counts are props from the booth, display only, nothing is advised. */
const TollhouseHooksRow = React.forwardRef<HTMLDivElement, TollhouseHooksRowProps>(({ used, hooks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around rounded-md border-2 border-foreground bg-card py-2 text-foreground">{Array.from({ length: Math.min(hooks, 10) }, (_, i) => (<li key={i} className="flex h-10 flex-col items-center"><span className="block h-2 w-2 rounded-full bg-foreground" />{i < used ? (<svg aria-hidden viewBox="0 0 12 28" className="h-7 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="6" cy="6" r="4" /><path d="M6 10v16M6 18h4M6 23h3" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Hooks ${used} of ${hooks} in use`}</p>
    </div>
  );
});
TollhouseHooksRow.displayName = "TollhouseHooksRow";

export { TollhouseHooksRow };
