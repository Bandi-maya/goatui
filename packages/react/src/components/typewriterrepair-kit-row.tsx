"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items that come with the machine and whether each is present. */
  items: TypewriterrepairItem[];
}

export interface TypewriterrepairItem {
  id: string;
  /** Item as written, such as Case. */
  label: string;
  /** True when the item is present. */
  present: boolean;
}

/** A kit row. A box for each item with its name, a tick and the word present or an empty box and the word missing, and a line in words (Kit 3 of 4 present). States are props from the bench, display only, nothing is advised. */
const TypewriterrepairKitRow = React.forwardRef<HTMLDivElement, TypewriterrepairKitRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((i) => i.present).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{items.map((i) => (<li key={i.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", i.present ? "bg-foreground text-background" : "bg-card text-foreground")}>{i.present ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}<span>{i.label}</span><span className="ml-auto font-semibold">{i.present ? "present" : "missing"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{items.length === 0 ? "Kit none listed" : `Kit ${n} of ${items.length} present`}</p>
    </div>
  );
});
TypewriterrepairKitRow.displayName = "TypewriterrepairKitRow";

export { TypewriterrepairKitRow };
