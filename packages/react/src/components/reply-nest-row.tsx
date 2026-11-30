"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReplyNestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  author: string;
  posted: string;
  body: string;
  /** Nesting level, 0 is a top level reply. Capped at 5. */
  depth?: number;
  /** Replies hidden under this one. */
  replyCount?: number;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onReply?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One reply in a nested thread. Depth sets the indent and a guide line. The collapse button hides the body and says how many replies are folded away. */
const ReplyNestRow = React.forwardRef<HTMLDivElement, ReplyNestRowProps>(({ author, posted, body, depth = 0, replyCount = 0, collapsed, defaultCollapsed = false, onCollapsedChange, onReply, className, style, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultCollapsed), shut = collapsed ?? inner, d = Math.min(Math.max(depth, 0), 5);
  const toggle = () => { setInner(!shut); onCollapsedChange?.(!shut); };
  return (
    <div ref={ref} role="article" aria-label={`Reply by ${author}`} style={{ marginLeft: `${d * 1.25}rem`, ...style }} className={cn("flex w-full max-w-xl gap-2 border-l-2 border-border pl-3", className)} {...props}>
      <button type="button" aria-expanded={!shut} aria-label={shut ? `Expand reply by ${author}` : `Collapse reply by ${author}`} onClick={toggle} className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-foreground", focus)}>
        <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4 transition-transform duration-200 motion-reduce:transition-none", shut && "-rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">{author}</span>, {posted}</p>
        {shut ? <p className="mt-0.5 text-xs text-muted-foreground">{replyCount > 0 ? `${replyCount} ${replyCount === 1 ? "reply" : "replies"} hidden` : "Reply hidden"}</p> : (
          <>
            <p className="mt-0.5 whitespace-pre-line text-sm text-foreground">{body}</p>
            {onReply && <button type="button" onClick={onReply} className={cn("mt-1 min-h-8 rounded-md px-1 text-xs font-semibold text-foreground underline underline-offset-2", focus)}>Reply</button>}
          </>
        )}
      </div>
    </div>
  );
});
ReplyNestRow.displayName = "ReplyNestRow";

export { ReplyNestRow };
