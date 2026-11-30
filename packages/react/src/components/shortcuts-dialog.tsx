"use client";

import * as React from "react";
import { ModalShell, useControllable } from "../lib/modal-core";

export interface ShortcutGroup {
  title: string;
  shortcuts: readonly { label: string; keys: readonly string[] }[];
}

export interface ShortcutsDialogProps {
  groups: readonly ShortcutGroup[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  /** Open on "?" when focus is not in a text field. Default true. */
  hotkey?: boolean;
  className?: string;
}

/** A keyboard shortcut cheat sheet. Opens with "?" unless turned off. */
function ShortcutsDialog({ groups, open, defaultOpen, onOpenChange, title = "Keyboard shortcuts", hotkey = true, className }: ShortcutsDialogProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  React.useEffect(() => {
    if (!hotkey) return;
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "?" && !(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) set(!isOpen);
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [hotkey, isOpen, set]);
  return (
    <ModalShell open={isOpen} onOpenChange={set} title={title} className={className ?? "max-w-xl"}>
      <div className="mt-4 grid max-h-[60vh] gap-5 overflow-y-auto sm:grid-cols-2">
        {groups.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.title}</h3>
            <dl className="space-y-1.5">
              {g.shortcuts.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-3 text-sm">
                  <dt>{s.label}</dt>
                  <dd className="flex gap-1">
                    {s.keys.map((k) => (
                      <kbd key={k} className="min-w-6 rounded-md border border-border bg-muted px-1.5 py-0.5 text-center font-sans text-xs">{k}</kbd>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </ModalShell>
  );
}
ShortcutsDialog.displayName = "ShortcutsDialog";

export { ShortcutsDialog };
