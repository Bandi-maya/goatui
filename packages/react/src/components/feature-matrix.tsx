"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCross } from "../lib/sections";

export interface FeatureMatrixPlan {
  id: string;
  name: string;
  price?: string;
}

export interface FeatureMatrixRow {
  label: string;
  values: (boolean | string)[];
}

export interface FeatureMatrixGroup {
  title: string;
  rows: FeatureMatrixRow[];
}

export interface FeatureMatrixProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  plans: FeatureMatrixPlan[];
  groups: FeatureMatrixGroup[];
  /** Index of the recommended plan; its column is tinted. */
  highlightPlan?: number;
  /** Bounded scroll height in px; the header stays stuck on top. Default 480. */
  maxHeight?: number;
}

/** Feature matrix in a bounded scroll region: the plan header stays stuck while groups scroll. */
const FeatureMatrix = React.forwardRef<HTMLElement, FeatureMatrixProps>(
  ({ className, "aria-label": ariaLabel, title, plans, groups, highlightPlan, maxHeight = 480, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
        <div
          className={cn("overflow-auto rounded-xl border border-border bg-card", title && "mt-6")}
          style={{ maxHeight }}
        >
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead>
              <tr>
                <th scope="col" className="sticky top-0 z-10 bg-card p-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground shadow-[0_1px_0_0_var(--color-border)]">
                  Feature
                </th>
                {plans.map((p, i) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={cn(
                      "sticky top-0 z-10 bg-card p-3 text-center shadow-[0_1px_0_0_var(--color-border)]",
                      i === highlightPlan && "bg-primary/5"
                    )}
                  >
                    <span className="block text-sm font-semibold text-foreground">{p.name}</span>
                    {p.price && <span className="block text-xs font-normal tabular-nums text-muted-foreground">{p.price}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <React.Fragment key={g.title}>
                  <tr>
                    <th scope="colgroup" colSpan={plans.length + 1} className="bg-muted/50 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {g.title}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-border">
                      <th scope="row" className="p-3 text-left font-normal text-foreground">{r.label}</th>
                      {plans.map((p, i) => {
                        const v = r.values[i];
                        return (
                          <td key={p.id} className={cn("p-3 text-center", i === highlightPlan && "bg-primary/5")}>
                            {v === true ? (
                              <>
                                <IconCheck size={16} className="mx-auto text-primary" />
                                <span className="sr-only">Included</span>
                              </>
                            ) : v === false || v == null ? (
                              <>
                                <IconCross size={16} className="mx-auto text-muted-foreground/50" />
                                <span className="sr-only">Not included</span>
                              </>
                            ) : (
                              <span className="tabular-nums text-foreground">{v}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
);
FeatureMatrix.displayName = "FeatureMatrix";

export { FeatureMatrix };
