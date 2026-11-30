"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArtistStatementRowProps extends Base {
  artist: string;
  /** Statement text, shown as given and cut to three lines. */
  statement: string;
}

/** Artist statement row. Shows the statement cut to three lines. */
export const ArtistStatementRow = React.forwardRef<HTMLDivElement, ArtistStatementRowProps>(({ artist, statement, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Artist statement"}</p>
      <p className="m-0 break-words text-sm font-semibold text-foreground">{artist}</p>
      <p className="m-0 mt-1 line-clamp-3 break-words text-sm text-foreground">{statement}</p>
    </div>
  );
});
ArtistStatementRow.displayName = "ArtistStatementRow";
