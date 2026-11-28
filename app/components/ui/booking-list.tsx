"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string | number;
  guest: string;
  date: string; // "Dec 6"
  detail: string; // "Table for 4, 19:30"
  status: BookingStatus;
}

export interface BookingListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  bookings?: Booking[];
  title?: string;
  onChange?: (bookings: Booking[]) => void;
}

const DEFAULT_BOOKINGS: Booking[] = [
  { id: 1, guest: "Okafor", date: "Dec 6", detail: "For 4, 19:30", status: "pending" },
  { id: 2, guest: "Lindqvist", date: "Dec 6", detail: "For 2, 20:15", status: "confirmed" },
  { id: 3, guest: "Reyes", date: "Dec 7", detail: "For 6, 13:00", status: "cancelled" },
];

const ACTION: Record<BookingStatus, { label: string; next: BookingStatus }> = {
  pending: { label: "Confirm", next: "confirmed" },
  confirmed: { label: "Cancel", next: "cancelled" },
  cancelled: { label: "Restore", next: "pending" },
};

const BookingList = React.forwardRef<HTMLDivElement, BookingListProps>(
  ({ className, bookings = DEFAULT_BOOKINGS, title = "Bookings", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [rows, setRows] = React.useState<Booking[]>(bookings);

    const step = (id: string | number) =>
      setRows((prev) => {
        const next = prev.map((b) => (b.id === id ? { ...b, status: ACTION[b.status].next } : b));
        onChange?.(next);
        return next;
      });

    const open = rows.filter((r) => r.status === "pending").length;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{open} to confirm</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {rows.map((b) => {
            const cancelled = b.status === "cancelled";
            const a = ACTION[b.status];
            return (
              <li key={b.id} className="flex items-center gap-2 py-2.5 sm:gap-3">
                <div className="min-w-0 flex-1">
                  <span className="block font-serif text-sm sm:text-lg leading-tight tabular-nums text-muted-foreground">{b.date}</span>
                  <p className={clsx("truncate text-xs sm:text-sm font-semibold leading-snug transition-colors duration-150", cancelled ? "text-muted-foreground line-through decoration-1" : "text-foreground")}>
                    {b.guest}
                  </p>
                  <p className="whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    <span className={clsx(b.status === "confirmed" && "text-primary")}>{b.status}</span>
                  </p>
                  <p className="font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{b.detail}</p>
                </div>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => step(b.id)}
                  aria-label={`${a.label} booking for ${b.guest}`}
                  className={clsx(
                    "w-[4.75rem] sm:w-24 shrink-0 rounded-md border px-1 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    b.status === "pending"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  )}
                >
                  {a.label}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
BookingList.displayName = "BookingList";

export { BookingList };
export default BookingList;
