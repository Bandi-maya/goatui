"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarEndorsement {
  id: string;
  /** Endorsement as written, for example Solo flight. */
  name: string;
  /** Date it was given, as written. Leave out when not yet given. */
  givenOn?: string;
}

export interface HangarEndorseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Endorsements the school tracks. */
  endorsements: HangarEndorsement[];
}

/** An endorsement row. Each endorsement with a tick and the date given, or a dashed box and Not yet, and a line counting those held (2 of 4 endorsements held). The list and dates are props, nothing is given or checked. */
const HangarEndorseRow = React.forwardRef<HTMLDivElement, HangarEndorseRowProps>(({ endorsements, className, ...props }, ref) => {
  const held = endorsements.filter((e) => e.givenOn).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {endorsements.map((e) => (
          <li key={e.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", e.givenOn ? "border-border" : "border-dashed border-border")}>
            <span className="flex min-w-0 items-center gap-2">{e.givenOn ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span aria-hidden className="block h-3 w-3 shrink-0 rounded-md border-2 border-foreground" />}<span className="min-w-0 text-sm font-semibold">{e.name}</span></span>
            <span className="shrink-0">{e.givenOn ?? "Not yet"}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{held} of {endorsements.length} endorsements held</p>
    </div>
  );
});
HangarEndorseRow.displayName = "HangarEndorseRow";

export { HangarEndorseRow };
