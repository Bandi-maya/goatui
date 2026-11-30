"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PressCoverageLinkRowProps extends Base {
  outlet: string;
  headline: string;
  onOpen?: () => void;
}

/** Press coverage row with a Read button. */
export const PressCoverageLinkRow = React.forwardRef<HTMLDivElement, PressCoverageLinkRowProps>(({ outlet, headline, onOpen, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? outlet}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{headline}</p>
      </div>
      {onOpen && <button type="button" onClick={onOpen} aria-label={`Read: ${headline}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Read</button>}
    </div>
  );
});
PressCoverageLinkRow.displayName = "PressCoverageLinkRow";
