"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface ServerSectionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  server?: string;
  section?: string;
  tables?: string[];
  covers?: number;
}

/** Server section assignment row: server, their section, tables and covers tonight. */
export const ServerSectionRow = React.forwardRef<HTMLDivElement, ServerSectionRowProps>(function ServerSectionRow(
  { className, server = "Riya Kapoor", section = "Section B", tables = ["T10", "T11", "T12", "T13"], covers = 14, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <InitialsAvatar name={server} size={28} />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{server}</p>
        <p className="break-words text-xs text-muted-foreground">{section} · {covers} covers</p>
      </div>
      <div className="flex max-w-[45%] shrink-0 flex-wrap justify-end gap-1" role="list" aria-label={`Tables for ${server}`}>
        {tables.map((t) => (
          <span key={t} role="listitem" className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-foreground">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
});
