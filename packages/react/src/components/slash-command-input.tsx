"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface SlashCommand {
  id: string;
  label: string;
  hint?: string;
}

export interface SlashCommandInputProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Input text. A leading "/" opens the menu. */
  value: string;
  /** Called with the next text. */
  onValueChange: (next: string) => void;
  /** Available commands. */
  commands: SlashCommand[];
  /** Called when a command is chosen. */
  onCommand?: (command: SlashCommand) => void;
  /** Input placeholder. */
  placeholder?: string;
}

/** Input that opens a command menu when the text starts with a slash. */
export const SlashCommandInput = React.forwardRef<HTMLDivElement, SlashCommandInputProps>(
  ({ value, onValueChange, commands, onCommand, placeholder = "Type / for commands", className, ...props }, ref) => {
    const uid = React.useId();
    const [i, setI] = React.useState(0);
    const [dismissed, setDismissed] = React.useState(false);
    const q = value.startsWith("/") ? value.slice(1).toLowerCase() : null;
    const list = q === null ? [] : commands.filter((c) => c.label.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
    const open = q !== null && !dismissed && list.length > 0;
    const cur = Math.min(i, Math.max(0, list.length - 1));
    const pick = (c: SlashCommand) => {
      onCommand?.(c);
      onValueChange("");
      setDismissed(false);
    };
    return (
      <div ref={ref} className={cn("relative w-72", className)} {...props}>
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls={`${uid}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open ? `${uid}-${list[cur].id}` : undefined}
          value={value}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => { onValueChange(e.target.value); setI(0); setDismissed(false); }}
          onKeyDown={(e) => {
            if (!open) return;
            if (e.key === "ArrowDown") { e.preventDefault(); setI((cur + 1) % list.length); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setI((cur - 1 + list.length) % list.length); }
            else if (e.key === "Enter") { e.preventDefault(); pick(list[cur]); }
            else if (e.key === "Escape") { e.preventDefault(); setDismissed(true); }
          }}
          className="box-border h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        {open && (
          <ul id={`${uid}-list`} role="listbox" className="absolute inset-x-0 top-full z-10 m-0 mt-1 grid list-none gap-0.5 rounded-xl border border-border bg-card p-1 shadow-lg">
            {list.map((c, n) => (
              <li
                key={c.id}
                id={`${uid}-${c.id}`}
                role="option"
                aria-selected={n === cur}
                onPointerEnter={() => setI(n)}
                onMouseDown={(e) => { e.preventDefault(); pick(c); }}
                className={cn("flex cursor-pointer items-baseline justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm", n === cur ? "bg-secondary text-foreground" : "text-foreground")}
              >
                <span className="font-medium">/{c.id}</span>
                <span className="truncate text-xs text-muted-foreground">{c.hint ?? c.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
SlashCommandInput.displayName = "SlashCommandInput";
