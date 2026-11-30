"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Highlight, norm } from "../lib/listbox";
import { menuSurfaceClass } from "../lib/menu-core";

export interface TriggerOption {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  /** Text inserted in place of the trigger and query. Defaults to the label. */
  insert?: string;
}

export interface TriggerMenuProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange" | "value" | "defaultValue" | "onSelect"> {
  /** "/" gives a slash-command menu, "@" a mention menu. */
  trigger?: string;
  options: readonly TriggerOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called when an option is picked, after the text is inserted. */
  onPick?: (option: TriggerOption) => void;
  emptyText?: string;
}

/** A textarea that opens a filtered menu after a trigger character. Up/Down choose, Enter or Tab insert, Escape closes. */
const TriggerMenu = React.forwardRef<HTMLTextAreaElement, TriggerMenuProps>(
  ({ trigger = "/", options, value, defaultValue = "", onValueChange, onPick, emptyText = "No matches", className, onKeyDown, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const text = value ?? inner;
    const [caret, setCaret] = React.useState(0);
    const [active, setActive] = React.useState(0);
    const [dismissed, setDismissed] = React.useState(false);
    const area = React.useRef<HTMLTextAreaElement>(null);
    React.useImperativeHandle(ref, () => area.current as HTMLTextAreaElement);
    const id = React.useId();
    const before = text.slice(0, caret);
    const m = new RegExp(`(?:^|\\s)(${trigger.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^\\s]*)$`).exec(before);
    const query = m ? m[1].slice(trigger.length) : null;
    const results = query === null ? [] : options.filter((o) => !query || norm(o.label).includes(norm(query)));
    const open = query !== null && !dismissed;
    const cur = results[Math.min(active, results.length - 1)];
    const set = (v: string) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    const pick = (o: TriggerOption) => {
      if (!m) return;
      const start = caret - m[1].length;
      const ins = (o.insert ?? o.label) + " ";
      set(text.slice(0, start) + ins + text.slice(caret));
      onPick?.(o);
      const pos = start + ins.length;
      requestAnimationFrame(() => {
        area.current?.focus();
        area.current?.setSelectionRange(pos, pos);
        setCaret(pos);
      });
    };
    return (
      <div className="relative">
        <textarea
          ref={area}
          value={text}
          aria-controls={open ? `${id}-list` : undefined}
          aria-autocomplete="list"
          onChange={(e) => {
            set(e.target.value);
            setCaret(e.target.selectionStart);
            setActive(0);
            setDismissed(false);
          }}
          onSelect={(e) => setCaret(e.currentTarget.selectionStart)}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (!open) return;
            if (e.key === "ArrowDown") (e.preventDefault(), setActive((a) => (a + 1) % Math.max(results.length, 1)));
            else if (e.key === "ArrowUp") (e.preventDefault(), setActive((a) => (a - 1 + results.length) % Math.max(results.length, 1)));
            else if ((e.key === "Enter" || e.key === "Tab") && cur) (e.preventDefault(), pick(cur));
            else if (e.key === "Escape") (e.preventDefault(), setDismissed(true));
          }}
          className={cn("min-h-24 w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring", className)}
          {...props}
        />
        <span role="status" aria-live="polite" className="sr-only">{open ? (cur ? `${cur.label ?? cur.id}, ${results.indexOf(cur) + 1} of ${results.length}` : "") : ""}</span>
        {open && (
          <ul id={`${id}-list`} role="listbox" className={cn(menuSurfaceClass, "absolute left-0 top-full z-50 mt-1 max-h-60 w-full max-w-sm overflow-y-auto")}>
            {results.length === 0 && <li className="px-3 py-2 text-sm text-muted-foreground">{emptyText}</li>}
            {results.map((o) => (
              <li
                key={o.id}
                id={`${id}-${o.id}`}
                role="option"
                aria-selected={cur?.id === o.id}
                onMouseDown={(e) => (e.preventDefault(), pick(o))}
                onMouseMove={() => setActive(results.indexOf(o))}
                className={cn("flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm", cur?.id === o.id && "bg-muted")}
              >
                {o.icon && <span aria-hidden>{o.icon}</span>}
                <span className="flex-1">
                  <Highlight text={o.label} q={query ?? ""} />
                  {o.description && <span className="block text-xs text-muted-foreground">{o.description}</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
TriggerMenu.displayName = "TriggerMenu";

export { TriggerMenu };
