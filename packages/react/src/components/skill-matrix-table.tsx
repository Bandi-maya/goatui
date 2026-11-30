"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkillMatrixRow {
  name: string;
  /** One 0-max score per skill. */
  scores: number[];
}

export interface SkillMatrixTableProps extends React.HTMLAttributes<HTMLDivElement> {
  skills?: string[];
  rows?: SkillMatrixRow[];
  /** Maximum score, default 5. */
  max?: number;
}

const DEMO_SKILLS = ["React", "Motion", "A11y", "CSS", "TS"];
const DEMO_ROWS: SkillMatrixRow[] = ["Asha Verma", "Rohan Iyer", "Meera Nair", "Dev Kulkarni", "Sana Sheikh"].map((name, i) => ({
  name,
  scores: DEMO_SKILLS.map((_, j) => ((i * 3 + j * 7 + 4) % 5) + 1),
}));

/** People x skills matrix with dot ratings. */
const SkillMatrixTable = React.forwardRef<HTMLDivElement, SkillMatrixTableProps>(
  ({ skills = DEMO_SKILLS, rows = DEMO_ROWS, max = 5, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <th className="px-3 py-2.5">Member</th>
            {skills.map((s) => (
              <th key={s} className="px-3 py-2.5">{s}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.name} className="transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5 text-foreground">{r.name}</td>
              {r.scores.map((s, i) => (
                <td key={i} className="px-3 py-2.5">
                  <span className="inline-flex gap-1" role="img" aria-label={`${s} of ${max}`}>
                    {Array.from({ length: max }, (_, n) => (
                      <i key={n} className={cn("size-1.5 rounded-full", n < s ? "bg-primary" : "bg-muted")} />
                    ))}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
SkillMatrixTable.displayName = "SkillMatrixTable";

export { SkillMatrixTable };
