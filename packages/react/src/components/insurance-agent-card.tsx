"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, cardShell, focusRing } from "../lib/ins-utils";

export interface InsuranceAgentCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  name: string;
  /** For example "Your agent". */
  role?: string;
  phone?: string;
  email?: string;
  hours?: string;
}

const link = cn("grid min-h-11 flex-1 place-items-center rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing);

/** An agent contact card with call and email links. */
const InsuranceAgentCard = React.forwardRef<HTMLDivElement, InsuranceAgentCardProps>(({ name, role = "Your agent", phone, email, hours, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
    <div className="flex items-center gap-3">
      <Initials name={name} />
      <div className="min-w-0"><strong className="block truncate text-sm">{name}</strong><span className="text-xs text-muted-foreground">{role}{hours ? ` · ${hours}` : ""}</span></div>
    </div>
    {phone || email ? (
      <div className="mt-3 flex gap-2">
        {phone ? <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={link}>Call</a> : null}
        {email ? <a href={`mailto:${email}`} className={link}>Email</a> : null}
      </div>
    ) : null}
  </div>
));
InsuranceAgentCard.displayName = "InsuranceAgentCard";

export { InsuranceAgentCard };
