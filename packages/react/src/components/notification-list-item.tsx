"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface NotificationAction {
  id: string;
  label: string;
  primary?: boolean;
  onSelect?: () => void;
}
export interface NotificationListItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Time text such as "5m" or "Yesterday". */
  time?: string;
  unread?: boolean;
  /** Leading icon or avatar. */
  leading?: React.ReactNode;
  actions?: NotificationAction[];
  /** Makes the text area a button. */
  onOpen?: () => void;
  /** Shows a button to flip read state. */
  onToggleRead?: () => void;
}

/** One notification: an unread dot, title, description, time and optional action buttons. Unread is also spoken, not only drawn. */
const NotificationListItem = React.forwardRef<HTMLElement, NotificationListItemProps>(
  ({ title, description, time, unread = false, leading, actions, onOpen, onToggleRead, className, ...props }, ref) => {
    const body = (
      <>
        <span className="flex items-baseline justify-between gap-3">
          <span className={cn("min-w-0 truncate text-sm", unread ? "font-semibold" : "font-medium")}>{title}</span>
          {time ? <span className="shrink-0 text-xs text-muted-foreground">{time}</span> : null}
        </span>
        {description ? <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">{description}</span> : null}
      </>
    );
    return (
      <article ref={ref} data-unread={unread || undefined} className={cn("flex gap-3 rounded-lg border border-border px-3 py-3 text-card-foreground", unread ? "bg-card" : "bg-transparent", className)} {...props}>
        <span className="mt-1.5 grid w-2 shrink-0 place-items-center">
          {unread ? <><span aria-hidden className="size-2 rounded-full bg-primary" /><span className="sr-only">Unread</span></> : null}
        </span>
        {leading ? <span className="shrink-0">{leading}</span> : null}
        <div className="min-w-0 flex-1">
          {onOpen ? <button type="button" onClick={onOpen} className="block w-full rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{body}</button> : <div>{body}</div>}
          {actions?.length || onToggleRead ? (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {actions?.map((a) => (
                <button key={a.id} type="button" onClick={a.onSelect} className={cn("rounded-md px-2.5 py-1 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", a.primary ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted")}>{a.label}</button>
              ))}
              {onToggleRead ? <button type="button" onClick={onToggleRead} className="ml-auto rounded px-1.5 py-1 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{unread ? "Mark as read" : "Mark as unread"}</button> : null}
            </div>
          ) : null}
        </div>
      </article>
    );
  }
);
NotificationListItem.displayName = "NotificationListItem";
export { NotificationListItem };
