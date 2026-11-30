"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  cta?: string;
}

export interface AnnouncementPopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  announcements?: Announcement[];
  onChange?: (readIds: string[]) => void;
}

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  { id: "n1", title: "Bulk actions are here", body: "Select any set of rows and archive, export or delete in one go.", date: "28 Nov", cta: "See how" },
  { id: "n2", title: "New audit log", body: "Every workspace change now has a full, filterable history.", date: "25 Nov", cta: "Open the log" },
];

const AnnouncementPopover = React.forwardRef<HTMLDivElement, AnnouncementPopoverProps>(
  ({ className, announcements = DEFAULT_ANNOUNCEMENTS, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const [read, setRead] = React.useState<string[]>([]);
    const unread = announcements.filter((a) => !read.includes(a.id));

    const markAll = () => {
      const next = announcements.map((a) => a.id);
      setRead(next);
      onChange?.(next);
    };

    return (
      <div ref={ref} className={cn("relative inline-block text-left", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Announcements, ${unread.length} unread`}
          onClick={() => setOpen((v) => !v)}
          className="relative grid h-11 w-11 place-items-center rounded-md border border-border bg-card text-muted-foreground shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors duration-150 hover:bg-muted hover:text-foreground"
        >
          <BellIcon className="h-4.5 w-4.5" />
          {unread.length > 0 && (
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] tabular-nums text-primary-foreground">
              {unread.length}
            </span>
          )}
        </button>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="dialog"
            aria-label="What's new"
            className="absolute right-0 z-10 mt-2 w-72 rounded-md border border-border bg-card p-3 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="font-serif text-base text-foreground">What&rsquo;s new</h3>
              <button
                type="button"
                onClick={markAll}
                className="min-h-11 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                Mark all read
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {announcements.map((a) => (
                <li key={a.id} className="rounded-md border border-border bg-background p-2.5">
                  <div className="flex items-baseline gap-2">
                    {!read.includes(a.id) && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />}
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{a.title}</span>
                    <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{a.date}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{a.body}</p>
                  {a.cta && (
                    <span className="mt-1 inline-block text-xs font-medium text-primary">{a.cta}</span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    );
  }
);
AnnouncementPopover.displayName = "AnnouncementPopover";

export { AnnouncementPopover };
