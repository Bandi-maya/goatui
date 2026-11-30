"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface Appointment {
  id: string;
  person: string;
  service?: string;
  /** Preformatted, e.g. "Mon 30 Nov, 10:00". */
  when: string;
  durationMinutes?: number;
  status?: "confirmed" | "pending" | "cancelled";
  avatarUrl?: string;
  joinHref?: string;
}

export interface AppointmentCardListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  appointments?: Appointment[];
  onReschedule?: (id: string) => void;
  onCancel?: (id: string) => void;
  emptyMessage?: React.ReactNode;
}

const STATUS: Record<string, string> = {
  confirmed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  cancelled: "bg-destructive/10 text-destructive",
};

/** Upcoming appointment cards with status badges and actions. */
export const AppointmentCardList = React.forwardRef<HTMLDivElement, AppointmentCardListProps>(function AppointmentCardList(
  { className, title = "Upcoming", appointments = [], onReschedule, onCancel, emptyMessage = "No appointments", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {appointments.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="space-y-3">
          {appointments.map((a) => (
            <li key={a.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground">
              {a.avatarUrl ? (
                <img alt="" src={a.avatarUrl} className="size-10 shrink-0 rounded-full bg-muted object-cover" />
              ) : (
                <InitialsAvatar name={a.person} size={40} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {a.person}
                  {a.service && <span className="font-normal text-muted-foreground"> &middot; {a.service}</span>}
                </p>
                <p className="text-xs tabular-nums text-muted-foreground">
                  {a.when}{a.durationMinutes != null && <> &middot; {a.durationMinutes} min</>}
                </p>
              </div>
              {a.status && (
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold capitalize", STATUS[a.status])}>{a.status}</span>
              )}
              <div className="flex shrink-0 items-center gap-1">
                {a.joinHref && (
                  <a href={a.joinHref} className={cn("rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>Join</a>
                )}
                {onReschedule && (
                  <button type="button" onClick={() => onReschedule(a.id)} className={cn("rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>Reschedule</button>
                )}
                {onCancel && a.status !== "cancelled" && (
                  <button type="button" onClick={() => onCancel(a.id)} className={cn("rounded-lg px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10", FOCUS_RING)}>Cancel</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
