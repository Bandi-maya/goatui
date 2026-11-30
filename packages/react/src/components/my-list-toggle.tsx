"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconPlus } from "../lib/sections";

export interface MyListToggleProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label"?: string;
  /** Title being added, used in the spoken label. */
  itemTitle?: string;
  inList?: boolean;
  defaultInList?: boolean;
  onInListChange?: (inList: boolean) => void;
  withLabel?: boolean;
}

/** My List add toggle: plus becomes a check when saved. */
const MyListToggle = React.forwardRef<HTMLElement, MyListToggleProps>(
  ({ className, "aria-label": ariaLabel, itemTitle, inList, defaultInList = false, onInListChange, withLabel = false, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultInList);
    const on = inList ?? inner;
    return (
      <section ref={ref} aria-label="My List" className="w-full" {...props}>
        <div className="mx-auto max-w-md px-4 py-6 sm:px-6">
          <button
            type="button"
            aria-pressed={on}
            aria-label={ariaLabel ?? `${on ? "Remove" : "Add"}${itemTitle ? ` ${itemTitle}` : ""} ${on ? "from" : "to"} My List`}
            onClick={() => {
              if (inList === undefined) setInner(!on);
              onInListChange?.(!on);
            }}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "border-success/50 bg-success/10 text-success" : "border-border text-foreground hover:bg-muted"
            )}
          >
            {on ? <IconCheck size={16} /> : <IconPlus size={16} />}
            {withLabel && (on ? "In My List" : "My List")}
          </button>
        </div>
      </section>
    );
  }
);
MyListToggle.displayName = "MyListToggle";

export { MyListToggle };
