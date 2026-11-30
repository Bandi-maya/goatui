import * as React from "react";
import { cn } from "../lib/utils";
import { CardIcon, MailIcon, NoteIcon, PhoneIcon, TicketIcon, VideoIcon } from "./crm-bits";

export type TouchpointKind = "call" | "email" | "meeting" | "ticket" | "billing" | "note";
export interface TouchpointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  kind: TouchpointKind;
  title: string;
  detail?: string;
  /** Display time such as "2h ago" or "Nov 4". */
  time: string;
  /** ISO value for the time element. */
  timeIso?: string;
  by?: string;
}

const meta: Record<TouchpointKind, { label: string; tile: string; Icon: (p: React.SVGProps<SVGSVGElement>) => React.JSX.Element }> = {
  call: { label: "Call", tile: "bg-sky-500/15 text-sky-700 dark:text-sky-300", Icon: PhoneIcon },
  email: { label: "Email", tile: "bg-amber-500/15 text-amber-700 dark:text-amber-300", Icon: MailIcon },
  meeting: { label: "Meeting", tile: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", Icon: VideoIcon },
  ticket: { label: "Support ticket", tile: "bg-red-500/15 text-red-700 dark:text-red-300", Icon: TicketIcon },
  billing: { label: "Billing", tile: "bg-teal-500/15 text-teal-700 dark:text-teal-300", Icon: CardIcon },
  note: { label: "Note", tile: "bg-muted text-muted-foreground", Icon: NoteIcon },
};

/** One event on an account timeline. A rounded tile carries the type icon, and the type is also spoken as text for screen readers. Put rows in a list. */
const TouchpointRow = React.forwardRef<HTMLDivElement, TouchpointRowProps>(({ kind, title, detail, time, timeIso, by, className, ...props }, ref) => {
  const m = meta[kind];
  return (
    <div ref={ref} className={cn("flex w-[32rem] max-w-full items-start gap-3", className)} {...props}>
      <span className={cn("inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full", m.tile)}><m.Icon className="h-[18px] w-[18px]" /></span>
      <div className="min-w-0 flex-1">
        <p className="m-0 text-sm font-medium text-foreground"><span className="sr-only">{m.label}: </span>{title}</p>
        {detail && <p className="m-0 mt-0.5 text-sm text-muted-foreground">{detail}</p>}
        <p className="m-0 mt-1 text-xs text-muted-foreground">{by && <>{by} · </>}<time dateTime={timeIso}>{time}</time></p>
      </div>
    </div>
  );
});
TouchpointRow.displayName = "TouchpointRow";
export { TouchpointRow };
