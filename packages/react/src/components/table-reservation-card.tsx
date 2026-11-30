import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { StatusBadge } from "./status-badge";

export type ReservationStatus = "confirmed" | "pending" | "cancelled";

export interface TableReservationCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  restaurant: string;
  /** Reservation start. */
  startsAt: Date | string;
  partySize: number;
  status?: ReservationStatus;
  address?: string;
  note?: string;
  onModify?: () => void;
  onCancel?: () => void;
  locale?: string;
  timeZone?: string;
}

const STATUS = { confirmed: { s: "success", t: "Confirmed" }, pending: { s: "warning", t: "Pending" }, cancelled: { s: "neutral", t: "Cancelled" } } as const;

/** Restaurant reservation summary with status and modify or cancel actions. Actions hide for cancelled bookings. */
const TableReservationCard = React.forwardRef<HTMLElement, TableReservationCardProps>(({ restaurant, startsAt, partySize, status = "confirmed", address, note, onModify, onCancel, locale, timeZone, className, ...props }, ref) => {
  const d = new Date(startsAt);
  const st = STATUS[status];
  return (
    <article ref={ref} className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold">{restaurant}</h3>
        <StatusBadge status={st.s} hideDot>{st.t}</StatusBadge>
      </div>
      <p className={cn("mt-2 text-sm", status === "cancelled" && "text-muted-foreground line-through")}>
        <time dateTime={d.toISOString()}>{d.toLocaleString(locale, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone })}</time>
        {" · "}Table for {partySize}
      </p>
      {address && <p className="text-xs text-muted-foreground">{address}</p>}
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
      {status !== "cancelled" && (onModify || onCancel) && (
        <div className="mt-4 flex gap-2">
          {onModify && <Button size="sm" variant="outline" onClick={onModify}>Change</Button>}
          {onCancel && <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button>}
        </div>
      )}
    </article>
  );
});
TableReservationCard.displayName = "TableReservationCard";

export { TableReservationCard };
