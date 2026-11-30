"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type CareKind = "do" | "dont";
export interface CareInstruction { id: string; text: string; kind: CareKind }
export interface CareInstructionListProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  items: CareInstruction[];
  heading?: string;
}

/** Product care list with a do or do not mark per line. Meaning is in text and icon, not color alone. */
export const CareInstructionList = React.forwardRef<HTMLDivElement, CareInstructionListProps>(({ items, heading = "Care instructions", className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? heading} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
    <h3 className="m-0 text-sm font-semibold text-foreground">{heading}</h3>
    <ul className="m-0 grid list-none gap-1.5 p-0">
      {items.map((i) => (
        <li key={i.id} className="flex items-start gap-2 text-sm text-foreground">
          <svg aria-hidden viewBox="0 0 16 16" className={cn("mt-0.5 h-4 w-4 shrink-0", i.kind === "do" ? "text-success" : "text-destructive")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{i.kind === "do" ? <path d="M3 8.5l3.2 3L13 4.5" /> : <path d="M4 4l8 8M12 4l-8 8" />}</svg>
          <span><span className="sr-only">{i.kind === "do" ? "Do: " : "Do not: "}</span>{i.text}</span>
        </li>
      ))}
    </ul>
  </section>
));
CareInstructionList.displayName = "CareInstructionList";
