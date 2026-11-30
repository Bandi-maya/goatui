"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseTokensRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Token kinds with the tokens in stock. */
  kinds: TollhouseToken[];
}

export interface TollhouseToken {
  id: string;
  /** Kind as written, such as Brass. */
  label: string;
  /** Tokens in stock. */
  tokens: number;
}

/** A tokens row. A stack of discs for each kind with its height following the count and the largest solid, and a line in words (Tokens 3 kinds, 60 tokens, most Brass). Counts are props from the booth, display only, nothing is advised. */
const TollhouseTokensRow = React.forwardRef<HTMLDivElement, TollhouseTokensRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.tokens, 0);
  const top = Math.max(0, ...kinds.map((k) => k.tokens));
  const most = kinds.find((k) => k.tokens === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{kinds.map((k) => (<li key={k.id} className="flex flex-col items-center gap-1"><span>{k.tokens}</span><span className="flex flex-col-reverse gap-px">{Array.from({ length: Math.max(1, Math.min(8, top ? Math.ceil((k.tokens / top) * 8) : 1)) }, (_, i) => (<span key={i} className={cn("block h-1.5 w-10 rounded-full border-2 border-foreground", k === most ? "bg-foreground" : "bg-card")} />))}</span><span>{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Tokens none in stock" : `Tokens ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "token" : "tokens"}, most ${most.label}`}</p>
    </div>
  );
});
TollhouseTokensRow.displayName = "TollhouseTokensRow";

export { TollhouseTokensRow };
