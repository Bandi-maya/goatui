"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ApiParam { name: string; type: string; required?: boolean; description?: string; default?: string }

export interface ParamTableProps extends React.HTMLAttributes<HTMLDivElement> {
  params: ApiParam[];
  /** Caption above the table, such as "Query parameters". */
  caption?: string;
}

/** An API parameter table: monospace name, type, a Required pill, default and description. Stacks into labeled cards under 40rem so nothing scrolls sideways on phones. */
const ParamTable = React.forwardRef<HTMLDivElement, ParamTableProps>(({ params, caption = "Parameters", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-[38rem] max-w-full rounded-2xl border border-border bg-card", className)} {...props}>
    <h3 className="m-0 border-b border-border px-4 py-2 text-sm font-semibold text-foreground">{caption}</h3>
    <ul className="m-0 list-none p-0">
      {params.map((p) => (
        <li key={p.name} className="border-b border-border/60 px-4 py-3 last:border-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><code className="font-mono text-sm font-medium text-foreground">{p.name}</code><span className="font-mono text-xs text-muted-foreground">{p.type}</span>
            {p.required && <span className="rounded-full bg-destructive/15 px-2 text-[11px] font-medium text-destructive">Required</span>}
            {p.default !== undefined && <span className="text-xs text-muted-foreground">default <code className="font-mono">{p.default}</code></span>}</div>
          {p.description && <p className="m-0 mt-1 text-sm leading-5 text-muted-foreground">{p.description}</p>}
        </li>
      ))}
      {params.length === 0 && <li className="p-4 text-sm text-muted-foreground">No parameters.</li>}
    </ul>
  </div>
));
ParamTable.displayName = "ParamTable";

export { ParamTable };
