import * as React from "react";
import { cn } from "../lib/utils";

export interface NotificationBellProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  count?: number;
  /** Counts above this show as "99+". */
  max?: number;
  /** Ring pulse around the badge while there are unread items. Off under reduced motion. */
  pulse?: boolean;
}

/** Bell button with an unread count badge. The accessible name carries the count, so the badge itself is hidden from screen readers. */
const NotificationBell = React.forwardRef<HTMLButtonElement, NotificationBellProps>(
  ({ count = 0, max = 99, pulse = false, className, "aria-label": ariaLabel, ...props }, ref) => {
    const text = count > max ? `${max}+` : String(count);
    const name = ariaLabel ?? (count > 0 ? `Notifications, ${count} unread` : "Notifications");
    return (
      <button ref={ref} type="button" aria-label={name} className={cn("relative grid size-10 place-items-center rounded-full text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
        {count > 0 ? (
          <span data-badge aria-hidden className="absolute -right-0.5 -top-0.5 grid">
            {pulse ? <span data-pulse className="absolute inset-0 animate-ping rounded-full bg-destructive/60 motion-reduce:hidden" /> : null}
            <span className="relative grid h-[18px] min-w-[18px] place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-primary-foreground">{text}</span>
          </span>
        ) : null}
      </button>
    );
  }
);
NotificationBell.displayName = "NotificationBell";
export { NotificationBell };
