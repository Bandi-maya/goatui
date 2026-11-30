"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DressColourRequestRowProps extends Base {
  /** Request text, for example "Please wear a touch of yellow." */
  request: string;
  /** Note text. */
  note?: string;
}

/** Dress and colour request row. The wording comes from props. */
export const DressColourRequestRow = React.forwardRef<HTMLDivElement, DressColourRequestRowProps>(({ request, note, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Dress and colour"}</p>
      <p className="m-0 break-words text-sm text-foreground">{request}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
DressColourRequestRow.displayName = "DressColourRequestRow";
