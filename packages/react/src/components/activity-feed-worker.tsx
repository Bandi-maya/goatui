import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface ActivityItemWorker {
  id: string;
  actor: string;
  /** Verb phrase, for example "commented on". */
  action: string;
  target?: string;
  time: string;
  /** Group heading such as "Today". Consecutive items with the same group share a heading. */
  group?: string;
  unread?: boolean;
  avatarSrc?: string;
  detail?: React.ReactNode;
}

export interface ActivityFeedPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly ActivityItemWorker[];
  /** Shown when items is empty. */
  empty?: React.ReactNode;
}

/** Activity stream grouped under day headings. Each row reads "actor action target" with a time and optional unread dot. */
const ActivityFeedWorker = React.forwardRef<HTMLDivElement, ActivityFeedPropsWorker>(({ items, empty = "Nothing yet", className, ...props }, ref) => {
  if (items.length === 0) return <div ref={ref} className={cn("rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground", className)} {...props}>{empty}</div>;
  return (
    <div ref={ref} className={cn("flex flex-col", className)} {...props}>
      {items.map((it, i) => {
        const heading = it.group && it.group !== items[i - 1]?.group;
        return (
          <React.Fragment key={it.id}>
            {heading && <h3 className="px-1 pb-1 pt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground first:pt-0">{it.group}</h3>}
            <article className="flex gap-3 rounded-md px-1 py-2.5">
              <Initials name={it.actor} src={it.avatarSrc} />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{it.actor}</span> {it.action}
                  {it.target && <> <span className="font-medium text-foreground">{it.target}</span></>}
                </p>
                {it.detail && <div className="mt-1 text-sm text-muted-foreground">{it.detail}</div>}
              </div>
              <div className="flex shrink-0 items-start gap-2">
                <time className="text-xs tabular-nums text-muted-foreground">{it.time}</time>
                {it.unread && <span role="img" aria-label="Unread" className="mt-1 h-2 w-2 rounded-full bg-primary" />}
              </div>
            </article>
          </React.Fragment>
        );
      })}
    </div>
  );
});
ActivityFeedWorker.displayName = "ActivityFeedWorker";

export { ActivityFeedWorker };
