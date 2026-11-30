import * as React from "react";
import { cn } from "../lib/utils";
import { MiniAvatar } from "./issue-bits";

export interface ChangeLogEntryProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  actor: string;
  /** What changed, such as "changed the status". Leave out for a comment. */
  action?: string;
  from?: string;
  to?: string;
  time: string;
  /** Comment text. */
  comment?: string;
}

/** One line of an issue's history. A change reads "Asha changed the status from To do to In progress" with both values as chips, and a comment shows its text under the line. Meant to sit in a list. */
const ChangeLogEntry = React.forwardRef<HTMLLIElement, ChangeLogEntryProps>(({ actor, action, from, to, time, comment, className, ...props }, ref) => (
  <li ref={ref} className={cn("flex w-[34rem] max-w-full list-none gap-3", className)} {...props}>
    <MiniAvatar name={actor} className="mt-0.5" />
    <div className="min-w-0 flex-1">
      <p className="m-0 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-foreground"><span className="font-semibold">{actor}</span><span className="text-muted-foreground">{action ?? "commented"}</span>
        {from && <><span className="text-muted-foreground">from</span><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{from}</span></>}
        {to && <><span className="text-muted-foreground">to</span><span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium">{to}</span></>}
        <time className="text-xs text-muted-foreground">· {time}</time></p>
      {comment && <p className="m-0 mt-1.5 rounded-2xl bg-muted/60 px-3 py-2 text-sm leading-relaxed text-foreground">{comment}</p>}
    </div>
  </li>
));
ChangeLogEntry.displayName = "ChangeLogEntry";
export { ChangeLogEntry };
