import * as React from "react";
import { cn } from "../lib/utils";

export type CalloutKind = "note" | "tip" | "warning" | "danger";
export interface DocCalloutProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  kind?: CalloutKind;
  /** Heading. Defaults to the kind name. */
  heading?: string;
  children: React.ReactNode;
}

const kinds: Record<CalloutKind, { label: string; box: string; icon: React.ReactNode }> = {
  note: { label: "Note", box: "border-sky-500/40 bg-sky-500/10", icon: <><circle cx="10" cy="10" r="7" /><path d="M10 9v4.500M10 6.500v.01" /></> },
  tip: { label: "Tip", box: "border-emerald-500/40 bg-emerald-500/10", icon: <><path d="M7 14.500h6M8 17h4" /><path d="M10 2.500a5 5 0 0 0-3 9c.7.6 1 1.200 1 2h4c0-.8.3-1.400 1-2a5 5 0 0 0-3-9z" /></> },
  warning: { label: "Warning", box: "border-amber-500/50 bg-amber-500/10", icon: <><path d="M10 3 2.500 16h15z" /><path d="M10 8v3.500M10 14v.01" /></> },
  danger: { label: "Danger", box: "border-red-500/50 bg-red-500/10", icon: <><circle cx="10" cy="10" r="7" /><path d="m7.500 7.500 5 5M12.500 7.500l-5 5" /></> },
};

/** A callout for docs: note, tip, warning or danger. The kind is written in the heading and drawn as an icon, so color is never the only cue. */
const DocCallout = React.forwardRef<HTMLElement, DocCalloutProps>(({ kind = "note", heading, children, className, ...props }, ref) => {
  const k = kinds[kind];
  return (
    <aside ref={ref} role="note" aria-label={k.label} className={cn("flex w-[40rem] max-w-full gap-3 rounded-2xl border p-4", k.box, className)} {...props}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 shrink-0 text-foreground">{k.icon}</svg>
      <div className="min-w-0 text-sm leading-relaxed text-foreground"><p className="m-0 font-semibold">{heading ?? k.label}</p><div className="mt-1 [&>p]:m-0">{children}</div></div>
    </aside>
  );
});
DocCallout.displayName = "DocCallout";
export { DocCallout };
