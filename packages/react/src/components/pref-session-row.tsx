import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefSessionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  device: string;
  /** City or IP, display text. */
  location?: string;
  /** Display text such as "Active now". */
  lastActive?: string;
  current?: boolean;
  onSignOut?: () => void;
}

/** One signed-in session. The current one says so in text and has no sign-out button. */
const PrefSessionRow = React.forwardRef<HTMLDivElement, PrefSessionRowProps>(({ device, location, lastActive, current = false, onSignOut, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center gap-3 py-3", className)} {...props}>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-medium">{device}{current && <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">This device</span>}</p>
      <p className="text-xs text-muted-foreground">{[location, lastActive].filter(Boolean).join(" · ")}</p>
    </div>
    {onSignOut && !current && <button type="button" aria-label={`Sign out ${device}`} onClick={onSignOut} className="min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Sign out</button>}
  </div>
));
PrefSessionRow.displayName = "PrefSessionRow";
export { PrefSessionRow };
