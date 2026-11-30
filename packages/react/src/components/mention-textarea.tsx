"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ListPanel, optionClass } from "../lib/listbox";

export interface MentionTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange"> {
  /** Names that can be mentioned, without the trigger character. */
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Character that opens the list. Default "@". */
  trigger?: string;
  /** Maximum suggestions shown. Default 4. */
  limit?: number;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Type the trigger at the end of the text and a small list of matches opens. Enter or Tab picks. */
const MentionTextarea = React.forwardRef<HTMLTextAreaElement, MentionTextareaProps>(
  ({ options, value, defaultValue = "", onValueChange, trigger = "@", limit = 4, className, onKeyDown, ...props }, ref) => {
    const id = React.useId();
    const [inner, setInner] = React.useState(defaultValue);
    const text = value ?? inner;
    const [active, setActive] = React.useState(0);
    const re = React.useMemo(() => new RegExp(`${escapeRe(trigger)}(\\w*)$`), [trigger]);
    const m = text.match(re);
    const list = m ? options.filter((p) => p.toLowerCase().startsWith(m[1].toLowerCase())).slice(0, limit) : [];
    const open = !!m && list.length > 0;
    const commit = (t: string) => {
      if (value === undefined) setInner(t);
      onValueChange?.(t);
    };
    const pick = (p: string) => {
      commit(text.replace(re, `${trigger}${p} `));
      setActive(0);
    };
    return (
      <div className="relative w-full max-w-xs">
        <textarea
          ref={ref}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-p`}
          aria-autocomplete="list"
          rows={3}
          value={text}
          onChange={(e) => {
            commit(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented || !open) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(list.length - 1, a + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            }
            if (e.key === "Enter" || e.key === "Tab") {
              e.preventDefault();
              pick(list[active]);
            }
          }}
          className={cn("w-full resize-none rounded-xl border border-border bg-card p-3 text-sm leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
          {...props}
        />
        <ListPanel open={open} id={`${id}-p`} className="left-3 right-auto w-44">
          {list.map((p, i) => (
            <div
              key={p}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onPointerDown={(e) => {
                e.preventDefault();
                pick(p);
              }}
              className={optionClass(i === active)}
            >
              <span className="grid size-6 place-items-center rounded-full bg-primary text-[10px] font-semibold uppercase text-primary-foreground">{p[0]}</span>
              <span className="text-sm text-foreground">
                {trigger}
                {p}
              </span>
            </div>
          ))}
        </ListPanel>
      </div>
    );
  }
);
MentionTextarea.displayName = "MentionTextarea";

export { MentionTextarea };
