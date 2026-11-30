import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";

export interface ActivityEvent {
  id: string;
  actor: string;
  actorSrc?: string;
  /** What happened, e.g. "commented on Design review". */
  action: React.ReactNode;
  /** ISO date string. Used for grouping and the <time> element. */
  at: string;
  detail?: React.ReactNode;
}

export interface ActivityFeedProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  events: readonly ActivityEvent[];
  /** Group events under a heading per calendar day. */
  groupByDay?: boolean;
  locale?: string;
  emptyText?: string;
}

/** Who-did-what feed, newest first, optionally grouped by day. */
const ActivityFeed = React.forwardRef<HTMLDivElement, ActivityFeedProps>(({ events, groupByDay = true, locale, emptyText = "No activity yet.", className, ...props }, ref) => {
  const sorted = [...events].sort((a, b) => +new Date(b.at) - +new Date(a.at));
  const day = (iso: string) => new Date(iso).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" });
  const time = (iso: string) => new Date(iso).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
  if (sorted.length === 0) return <p ref={ref as React.Ref<HTMLParagraphElement>} className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>;
  let last = "";
  return (
    <div ref={ref} className={cn("space-y-1", className)} {...props}>
      <ul className="space-y-4">
        {sorted.map((e) => {
          const d = day(e.at);
          const head = groupByDay && d !== last ? d : undefined;
          last = d;
          return (
            <React.Fragment key={e.id}>
              {head && <li role="presentation" className="pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground first:pt-0">{head}</li>}
              <li className="flex gap-3 text-sm">
                <UserAvatar name={e.actor} src={e.actorSrc} size="sm" />
                <div className="min-w-0 flex-1">
                  <p>
                    <span className="font-medium text-foreground">{e.actor}</span> <span className="text-muted-foreground">{e.action}</span>
                  </p>
                  {e.detail && <div className="mt-1 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">{e.detail}</div>}
                </div>
                <time dateTime={e.at} className="shrink-0 text-xs text-muted-foreground">{time(e.at)}</time>
              </li>
            </React.Fragment>
          );
        })}
      </ul>
    </div>
  );
});
ActivityFeed.displayName = "ActivityFeed";

export { ActivityFeed };
