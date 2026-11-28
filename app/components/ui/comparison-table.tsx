"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, MinusSignIcon, CrownIcon } from "@hugeicons/core-free-icons";

export type CellValue = boolean | string;

export interface ComparisonTableProps extends React.HTMLAttributes<HTMLDivElement> {
  plans?: string[];
  features?: { name: string; values: CellValue[] }[];
  highlightPlan?: number;
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

function Cell({ value }: { value: CellValue }) {
  if (value === true)
    return <HugeiconsIcon icon={Tick01Icon} size={14} strokeWidth={2.5} className="text-emerald-600 dark:text-emerald-400" />;
  if (value === false)
    return <HugeiconsIcon icon={MinusSignIcon} size={14} strokeWidth={2} className="text-muted-foreground/40" />;
  return <span className="text-[11px] sm:text-xs font-semibold text-foreground">{value}</span>;
}

const ComparisonTable = React.forwardRef<HTMLDivElement, ComparisonTableProps>(
  (
    {
      className,
      plans = ["Starter", "Pro", "Team"],
      features = [
        { name: "Components", values: ["20", "60", "All"] },
        { name: "Theme tokens", values: [true, true, true] },
        { name: "Dark mode", values: [true, true, true] },
        { name: "Motion presets", values: [false, true, true] },
        { name: "Figma kit", values: [false, true, true] },
        { name: "Priority support", values: [false, false, true] },
      ],
      highlightPlan = 1,
      title = "Compare plans",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [activePlan, setActivePlan] = React.useState(highlightPlan);
    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>

        {/* Below sm one plan shows at a time, picked with chips; nothing is removed */}
        <div className="sm:hidden">
          <div className="mb-2 flex w-full gap-0.5 rounded-md bg-muted p-0.5" role="tablist" aria-label="Plan">
            {plans.map((plan, i) => {
              const active = i === activePlan;
              return (
                <button
                  key={plan}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePlan(i)}
                  className={clsx(
                    "inline-flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-[6px] px-1 py-1.5 text-[11px] font-semibold outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {plan}
                  {i === highlightPlan && (
                    <HugeiconsIcon icon={CrownIcon} size={11} className={active ? "text-primary-foreground" : "text-amber-500"} strokeWidth={2} />
                  )}
                </button>
              );
            })}
          </div>
          <ul className="divide-y divide-border">
            {features.map((feature) => (
              <li key={feature.name} className="flex items-center justify-between gap-2 py-2">
                <span className="min-w-0 text-[11px] font-medium leading-snug text-foreground">
                  {feature.name}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activePlan}
                    initial={reduceMotion ? false : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="inline-flex shrink-0 items-center justify-end"
                  >
                    <Cell value={feature.values[activePlan]} />
                  </motion.span>
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>

        {/* From sm up the full side-by-side comparison fits */}
        <div className="hidden sm:block overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full min-w-[300px] border-collapse text-left">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-[88px] sm:w-auto bg-card py-2 pr-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  Feature
                </th>
                {plans.map((plan, i) => (
                  <th
                    key={plan}
                    className={clsx(
                      "px-2 py-2 text-center text-[11px] sm:text-xs font-bold",
                      i === highlightPlan ? "text-primary" : "text-foreground"
                    )}
                  >
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      {plan}
                      {i === highlightPlan && (
                        <HugeiconsIcon icon={CrownIcon} size={12} className="text-amber-500" strokeWidth={2} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, row) => (
                <motion.tr
                  key={feature.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15, ease: EASE_OUT, delay: reduceMotion ? 0 : row * 0.03 }}
                  className="border-t border-border"
                >
                  <td className="sticky left-0 z-10 w-[88px] sm:w-auto bg-card py-2 pr-2 text-[11px] sm:text-xs font-medium leading-snug text-foreground">
                    {feature.name}
                  </td>
                  {feature.values.map((value, i) => (
                    <td
                      key={i}
                      className={clsx(
                        "px-2 py-2 text-center",
                        i === highlightPlan && "bg-primary/[0.05]"
                      )}
                    >
                      <span className="inline-flex items-center justify-center">
                        <Cell value={value} />
                      </span>
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
);
ComparisonTable.displayName = "ComparisonTable";

export default ComparisonTable;
