"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassCommand {
  id: string;
  label: string;
  hint?: string;
  onRun?: () => void;
}

export interface GlassCommandPaletteProps {
  commands: readonly GlassCommand[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opens on Ctrl or Cmd plus this key. Default "k". Pass "" to turn off. */
  shortcut?: string;
  /** Optional trigger element rendered via asChild. */
  children?: React.ReactElement;
  placeholder?: string;
}

/** Command palette on a glass lens. Type to filter, arrows to move, Enter to run, Escape to close. */
function GlassCommandPalette({ commands, open, defaultOpen, onOpenChange, shortcut = "k", children, placeholder = "Type a command" }: GlassCommandPaletteProps) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = React.useCallback((o: boolean) => {
    if (open === undefined) setInner(o);
    onOpenChange?.(o);
  }, [open, onOpenChange]);
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const listId = React.useId();
  const list = commands.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));
  React.useEffect(() => { setActive(0); }, [q]);
  React.useEffect(() => { if (!isOpen) setQ(""); }, [isOpen]);
  React.useEffect(() => {
    if (!shortcut) return;
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcut.toLowerCase()) { e.preventDefault(); setOpen(!isOpen); }
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [shortcut, isOpen, setOpen]);
  const run = (c?: GlassCommand) => { if (!c) return; c.onRun?.(); setOpen(false); };
  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      {children && <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <DialogPrimitive.Content aria-describedby={undefined} className="fixed top-[15vh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 outline-none">
          <DialogPrimitive.Title className="sr-only">Command palette</DialogPrimitive.Title>
          <GlassPanel height={120 + Math.max(1, list.length) * 44} radius={22} inset={4}>
            <div className="w-full text-left text-white">
              <input
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={list[active] ? `${listId}-${list[active].id}` : undefined}
                aria-label="Search commands"
                autoFocus
                value={q}
                placeholder={placeholder}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (list.length ? (a + 1) % list.length : 0)); }
                  else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (list.length ? (a - 1 + list.length) % list.length : 0)); }
                  else if (e.key === "Enter") { e.preventDefault(); run(list[active]); }
                }}
                className="min-h-11 w-full rounded-lg bg-white/10 px-3 text-sm text-white outline-none placeholder:text-white/70 focus-visible:ring-2 focus-visible:ring-ring"
              />
              <ul id={listId} role="listbox" aria-label="Commands" className="mt-2">
                {list.length === 0 && <li role="presentation" className="px-3 py-3 text-sm text-white/80">No matching commands.</li>}
                {list.map((c, i) => (
                  <li key={c.id} id={`${listId}-${c.id}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => run(c)} className={cn("flex min-h-11 cursor-pointer items-center justify-between rounded-lg px-3 text-sm", i === active && "bg-white/20")}>
                    {c.label}
                    {c.hint && <kbd className="text-xs text-white/70">{c.hint}</kbd>}
                  </li>
                ))}
              </ul>
            </div>
          </GlassPanel>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { GlassCommandPalette };
