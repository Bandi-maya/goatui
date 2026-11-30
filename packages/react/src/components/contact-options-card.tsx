import * as React from "react";
import { cn } from "../lib/utils";

export interface ContactOption { id: string; label: string; detail: string; /** Shown when the channel is closed, such as "Opens 9:00 AM". */ closedNote?: string; available?: boolean }
export interface ContactOptionsCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  heading?: string;
  options: ContactOption[];
  /** Called with the option id. */
  onContact?: (id: string) => void;
}

/** Ways to reach support, each with its detail and a button. A closed channel is disabled and says when it opens. */
const ContactOptionsCard = React.forwardRef<HTMLElement, ContactOptionsCardProps>(({ heading = "Contact us", options, onContact, className, ...props }, ref) => (
  <section ref={ref} aria-label={heading} className={cn("w-96 max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <h3 className="m-0 text-base font-semibold text-foreground">{heading}</h3>
    <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
      {options.map((o) => {
        const open = o.available !== false;
        return (
          <li key={o.id} className="flex min-w-0 items-center gap-3 rounded-2xl bg-muted/50 px-3 py-2">
            <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{o.label}</span><span className="block truncate text-xs text-muted-foreground">{open ? o.detail : o.closedNote ?? "Closed"}</span></span>
            <button type="button" disabled={!open} aria-label={(open ? "Start " : "Unavailable: ") + o.label} onClick={() => onContact?.(o.id)} className="inline-flex h-11 shrink-0 items-center rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [@media(hover:hover)]:hover:bg-muted">{open ? "Start" : "Closed"}</button>
          </li>
        );
      })}
    </ul>
  </section>
));
ContactOptionsCard.displayName = "ContactOptionsCard";
export { ContactOptionsCard };
