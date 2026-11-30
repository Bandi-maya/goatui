"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ContactChannel {
  id: string;
  /** Channel name, for example Text message. */
  name: string;
  /** Detail text, for example the number ending 42. */
  detail?: string;
}

export interface ContactPreferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ways to be contacted when the item is found. */
  channels: ContactChannel[];
  /** Controlled selected channel id. */
  selected?: string;
  /** Initial selected channel id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the channel id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};

/** A contact preference row. A radio group of channels with their detail, Selected in words with a mark, arrow keys move the choice. Channels are props, nothing is sent. */
const ContactPreferenceRow = React.forwardRef<HTMLDivElement, ContactPreferenceRowProps>(({ channels, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(channels.map((c) => c.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Contact preference" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {channels.map((c, i) => {
        const on = c.id === cur;
        return (
          <button key={c.id} type="button" role="radio" aria-checked={on} data-id={c.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(c.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{c.name}</span>{c.detail && <span className="block break-words text-xs text-muted-foreground">{c.detail}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
ContactPreferenceRow.displayName = "ContactPreferenceRow";

export { ContactPreferenceRow };
