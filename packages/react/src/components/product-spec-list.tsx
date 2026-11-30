"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SpecGroup { heading: string; items: { name: string; value: string }[] }
export interface ProductSpecListProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  groups: SpecGroup[];
}

/** Specs as definition lists under group headings. */
export const ProductSpecList = React.forwardRef<HTMLDivElement, ProductSpecListProps>(({ groups, className, label, ...props }, ref) => (
  <div ref={ref} aria-label={label ?? "Specifications"} className={cn("box-border grid w-full max-w-md gap-4", className)} {...props}>
    {groups.map((g) => (
      <section key={g.heading} className="grid gap-1">
        <h3 className="m-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.heading}</h3>
        <dl className="m-0 grid">
          {g.items.map((it) => <div key={it.name} className="flex justify-between gap-4 border-b border-border py-1.5 text-sm last:border-b-0"><dt className="text-muted-foreground">{it.name}</dt><dd className="m-0 text-right font-medium text-foreground">{it.value}</dd></div>)}
        </dl>
      </section>
    ))}
  </div>
));
ProductSpecList.displayName = "ProductSpecList";
