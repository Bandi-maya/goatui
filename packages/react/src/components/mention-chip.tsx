import * as React from "react";
import { cn } from "../lib/utils";

export interface MentionChipProps extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
  /** Name without the @. */
  name: string;
  /** The mention is of the current user: draws it stronger. */
  self?: boolean;
  onClick?: () => void;
}

/** Inline @mention. A mention of the current user is drawn in the primary colour and read out as "you". It becomes a button with a click handler. */
const MentionChip = React.forwardRef<HTMLElement, MentionChipProps>(
  ({ name, self = false, onClick, className, ...props }, ref) => {
    const cls = cn("inline-flex items-center rounded px-1 py-px text-[0.95em] font-medium", self ? "bg-primary/15 text-primary" : "bg-muted text-foreground", onClick && "cursor-pointer hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className);
    const content = <>@{name}{self ? <span className="sr-only"> (you)</span> : null}</>;
    return onClick
      ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" data-self={self || undefined} onClick={onClick} className={cls} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{content}</button>
      : <span ref={ref as React.Ref<HTMLSpanElement>} data-self={self || undefined} className={cls} {...props}>{content}</span>;
  }
);
MentionChip.displayName = "MentionChip";
export { MentionChip };
