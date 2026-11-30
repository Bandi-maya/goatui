"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "../lib/utils";
import { Highlight, norm } from "../lib/listbox";
import { menuSurfaceClass, Shortcut } from "../lib/menu-core";

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  /** Plain right-aligned hint text, for items without a shortcut. */
  hint?: string;
  /** Extra words that match the search but are not shown. */
  keywords?: readonly string[];
  disabled?: boolean;
}

export interface CommandPaletteProps {
  items: readonly CommandItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (item: CommandItem) => void;
  placeholder?: string;
  emptyText?: string;
  /** Accessible title for the dialog. */
  title?: string;
  /** Open with Ctrl or Cmd plus this key. `true` means K. Off by default. */
  hotkey?: string | boolean | null;
  /** Optional element that opens the palette on click. */
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  className?: string;
}

/** Search-and-run palette in a dialog. Type to filter, Up/Down to move, Enter to run. */
function CommandPalette({
  items, open, defaultOpen, onOpenChange, onSelect, placeholder = "Type a command", emptyText = "No results", title = "Command palette", hotkey = false, trigger, className,
}: CommandPaletteProps) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = (v: boolean) => {
    if (open === undefined) setInner(v);
    onOpenChange?.(v);
  };
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const id = React.useId();
  const hotkeyKey = typeof hotkey === "string" ? hotkey : hotkey ? "k" : null;
  React.useEffect(() => {
    if (!hotkeyKey) return;
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === hotkeyKey.toLowerCase()) {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  });
  const results = React.useMemo(() => {
    const n = norm(q.trim());
    return items.filter((i) => !n || norm([i.label, i.group ?? "", ...(i.keywords ?? [])].join(" ")).includes(n));
  }, [items, q]);
  const enabled = results.filter((r) => !r.disabled);
  const cur = enabled[Math.min(active, Math.max(enabled.length - 1, 0))];
  const run = (item?: CommandItem) => {
    if (!item || item.disabled) return;
    onSelect?.(item);
    setOpen(false);
  };
  const groups = results.reduce<Record<string, CommandItem[]>>((acc, r) => {
    (acc[r.group ?? ""] ||= []).push(r);
    return acc;
  }, {});
  return (
    <>
    {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), setOpen(true)) })}
    <Dialog.Root
      open={isOpen}
      onOpenChange={(v) => {
        if (!v) {
          setQ("");
          setActive(0);
        }
        setOpen(v);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(menuSurfaceClass, "fixed left-1/2 top-[18%] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden p-0", className)}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <input
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-activedescendant={cur ? `${id}-${cur.id}` : undefined}
            aria-label={placeholder}
            autoFocus
            value={q}
            placeholder={placeholder}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              const i = Math.min(active, Math.max(enabled.length - 1, 0));
              if (e.key === "ArrowDown") (e.preventDefault(), setActive((i + 1) % Math.max(enabled.length, 1)));
              else if (e.key === "ArrowUp") (e.preventDefault(), setActive((i - 1 + enabled.length) % Math.max(enabled.length, 1)));
              else if (e.key === "Enter") (e.preventDefault(), run(cur));
            }}
            className="h-12 w-full border-b border-border bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <div id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-80 overflow-y-auto p-1">
            {results.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyText}</p>}
            {Object.entries(groups).map(([g, list]) => (
              <div key={g} role="group" aria-label={g || undefined}>
                {g && <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g}</div>}
                {list.map((r) => (
                  <div
                    key={r.id}
                    id={`${id}-${r.id}`}
                    role="option"
                    aria-selected={cur?.id === r.id}
                    aria-disabled={r.disabled || undefined}
                    onMouseMove={() => !r.disabled && setActive(enabled.indexOf(r))}
                    onClick={() => run(r)}
                    className={cn(
                      "flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-2 text-sm",
                      cur?.id === r.id && "bg-muted",
                      r.disabled && "pointer-events-none opacity-50"
                    )}
                  >
                    <span className="grid size-4 place-items-center" aria-hidden>{r.icon}</span>
                    <span className="flex-1"><Highlight text={r.label} q={q} /></span>
                    {r.shortcut ? <Shortcut>{r.shortcut}</Shortcut> : r.hint ? <kbd className="text-[11px] text-muted-foreground">{r.hint}</kbd> : null}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
    </>
  );
}
CommandPalette.displayName = "CommandPalette";

export { CommandPalette };