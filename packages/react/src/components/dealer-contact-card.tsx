"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, cardShell, focusRing } from "../lib/mkt-utils";

export interface DealerContactCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  name: string;
  address?: string;
  /** Rating out of 5. */
  rating?: number;
  hours?: string;
  phone?: string;
  onMessage?: () => void;
}

const action = cn("grid min-h-11 flex-1 place-items-center rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing);

/** A dealer card with call and message actions. */
const DealerContactCard = React.forwardRef<HTMLDivElement, DealerContactCardProps>(({ name, address, rating, hours, phone, onMessage, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
    <div className="flex items-center gap-3">
      <Initials name={name} />
      <div className="min-w-0"><strong className="block truncate text-sm">{name}</strong>{address ? <span className="block truncate text-xs text-muted-foreground">{address}</span> : null}</div>
    </div>
    {rating !== undefined || hours ? <p className="mt-2 text-xs text-muted-foreground">{rating !== undefined ? <span aria-label={`Rated ${rating} out of 5`}>{rating.toFixed(1)} / 5</span> : null}{rating !== undefined && hours ? " · " : ""}{hours}</p> : null}
    {phone || onMessage ? (
      <div className="mt-3 flex gap-2">
        {phone ? <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={action}>Call</a> : null}
        {onMessage ? <button type="button" onClick={onMessage} className={action}>Message</button> : null}
      </div>
    ) : null}
  </div>
));
DealerContactCard.displayName = "DealerContactCard";

export { DealerContactCard };
