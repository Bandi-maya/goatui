"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ApiPropRow {
  name: string;
  type: string;
  default?: string;
  description?: string;
  required?: boolean;
}

export interface ApiPropsTableProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  rows?: ApiPropRow[];
}

/** API reference prop table (docs UI). */
export const ApiPropsTable = React.forwardRef<HTMLElement, ApiPropsTableProps>(function ApiPropsTable(
  { className, title = "Props", rows = [], ...props }, ref
) {
  const captionId = React.useId();
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-base font-semibold text-foreground">{title}</h3>
      <div role="region" aria-labelledby={captionId} tabIndex={0} className={cn("overflow-x-auto rounded-lg border border-border", FOCUS_RING)}>
        <table className="w-full min-w-lg text-sm">
          <caption id={captionId} className="sr-only">{title}</caption>
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Prop</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Type</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Default</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-border last:border-0">
                <th scope="row" className="whitespace-nowrap px-3 py-2 text-left font-mono text-xs font-semibold text-primary">
                  {r.name}
                  {r.required && <span className="text-destructive" aria-label="required">*</span>}
                </th>
                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{r.type}</td>
                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{r.default ?? "-"}</td>
                <td className="px-3 py-2 text-muted-foreground">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
});
