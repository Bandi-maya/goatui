import * as React from "react";
import { cn } from "../lib/utils";

export interface NotificationDayGroupProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Day label such as "Today" or "Mon, Nov 23". */
  label: string;
  unreadCount?: number;
  /** Shows Mark all read while there are unread items. */
  onMarkAllRead?: () => void;
  markAllLabel?: string;
}

/** A day heading over a list of notifications, with an unread count and a Mark all read button. */
const NotificationDayGroup = React.forwardRef<HTMLElement, NotificationDayGroupProps>(
  ({ label, unreadCount = 0, onMarkAllRead, markAllLabel = "Mark all read", className, children, ...props }, ref) => {
    const id = React.useId();
    return (
      <section ref={ref} aria-labelledby={id} className={cn("grid gap-2", className)} {...props}>
        <header className="flex items-center justify-between gap-3 px-1">
          <h3 id={id} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {label}
            {unreadCount > 0 ? <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] normal-case tracking-normal text-primary">{unreadCount} unread</span> : null}
          </h3>
          {onMarkAllRead && unreadCount > 0 ? <button type="button" onClick={onMarkAllRead} className="rounded px-1.5 py-0.5 text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{markAllLabel}</button> : null}
        </header>
        <div className="grid gap-2">{children}</div>
      </section>
    );
  }
);
NotificationDayGroup.displayName = "NotificationDayGroup";
export { NotificationDayGroup };
