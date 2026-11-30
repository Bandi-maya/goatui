"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecipeSuggestionProduceRowProps extends Base {
  recipe: string;
  /** Produce the recipe uses. */
  produce: string[];
  onOpen?: () => void;
}

/** Recipe suggestion row listing the produce it uses, with a View button. */
export const RecipeSuggestionProduceRow = React.forwardRef<HTMLDivElement, RecipeSuggestionProduceRowProps>(({ recipe, produce, onOpen, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? recipe}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">Uses {produce.join(", ")}</p>
      </div>
      {onOpen && <button type="button" onClick={onOpen} aria-label={`View ${recipe}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View</button>}
    </div>
  );
});
RecipeSuggestionProduceRow.displayName = "RecipeSuggestionProduceRow";
