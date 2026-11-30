"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon, MinusIcon } from "../lib/table-shared";

export type FeatureCellValue = boolean | string;

export interface FeatureComparisonPlan {
  name: string;
  /** Small line under the plan name, e.g. a price. */
  note?: string;
}

export interface FeatureComparisonTableProps extends React.HTMLAttributes<HTMLDivElement> {
  plans?: FeatureComparisonPlan[];
  /** Rows of [feature, value per plan...]. boolean renders a tick or dash, strings render as-is. */
  features?: [string, ...FeatureCellValue[]][];
}

const DEMO_PLANS: FeatureComparisonPlan[] = [
  { name: "Starter", note: "Free" },
  { name: "Pro", note: "₹499/mo" },
  { name: "Team", note: "₹1,499/mo" },
];
const DEMO_FEATURES: [string, ...FeatureCellValue[]][] = [
  ["Components", "10", "300+", "300+"],
  ["Copy-paste export", true, true, true],
  ["Figma kit", false, true, true],
  ["Motion presets", false, true, true],
  ["Shared team library", false, false, true],
  ["Design reviews", false, false, true],
  ["Support", "Community", "Priority", "Dedicated"],
];

function Cell({ value }: { value: FeatureCellValue }) {
  if (typeof value === "string") return <span className="font-semibold tabular-nums text-foreground">{value}</span>;
  return value ? (
    <TickIcon size={14} className="text-success" />
  ) : (
    <MinusIcon size={14} className="text-muted-foreground/40" />
  );
}

/** Feature matrix with one row per capability and one column per plan. */
const FeatureComparisonTable = React.forwardRef<HTMLDivElement, FeatureComparisonTableProps>(
  ({ plans = DEMO_PLANS, features = DEMO_FEATURES, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border">
            <th className="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Feature</th>
            {plans.map((p) => (
              <th key={p.name} className="px-3 py-2.5 text-center">
                <strong className="block text-[13px] font-bold text-foreground">{p.name}</strong>
                {p.note && <span className="text-[11px] font-normal text-muted-foreground">{p.note}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {features.map(([feature, ...values]) => (
            <tr key={feature} className="transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5 text-foreground">{feature}</td>
              {values.map((v, i) => (
                <td key={i} className="px-3 py-2.5 text-center">
                  <Cell value={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
FeatureComparisonTable.displayName = "FeatureComparisonTable";

export { FeatureComparisonTable };
