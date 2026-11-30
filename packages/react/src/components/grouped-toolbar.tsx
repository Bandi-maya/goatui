"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ToolbarButton {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Toggle state. Makes the button a pressed toggle. */
  pressed?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface ToolbarGroup {
  id: string;
  label?: string;
  buttons: ToolbarButton[];
}

export interface GroupedToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  groups: ToolbarGroup[];
  /** Show the label next to the icon. */
  showLabels?: boolean;
}

/** Toolbar of button groups split by separators. One tab stop: Left and Right arrows move between buttons. */
const GroupedToolbar = React.forwardRef<HTMLDivElement, GroupedToolbarProps>(({ groups, showLabels = false, className, ...props }, ref) => {
  const root = React.useRef<HTMLDivElement | null>(null);
  const step = (el: HTMLElement, d: number) => {
    const all = Array.from(root.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
    const i = all.indexOf(el as HTMLButtonElement);
    all[(i + d + all.length) % all.length]?.focus();
  };
  return (
    <div
      ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }}
      role="toolbar"
      aria-label="Toolbar"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); step(e.target as HTMLElement, 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); step(e.target as HTMLElement, -1); }
      }}
      className={cn("flex items-center gap-1 border-b border-border bg-card px-2 py-1.5 text-card-foreground", className)}
      {...props}
    >
      {groups.map((g, gi) => (
        <React.Fragment key={g.id}>
          {gi > 0 ? <div role="separator" aria-orientation="vertical" className="mx-1 h-5 w-px bg-border" /> : null}
          <div role="group" aria-label={g.label} className="flex items-center gap-0.5">
            {g.buttons.map((b) => (
              <button key={b.id} type="button" title={b.label} aria-label={showLabels ? undefined : b.label} aria-pressed={b.pressed} disabled={b.disabled} onClick={b.onClick}
                className={cn("flex h-8 items-center gap-1.5 rounded-md px-2 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", b.pressed && "bg-muted font-medium text-primary")}>
                {b.icon ? <span aria-hidden>{b.icon}</span> : null}
                {showLabels || !b.icon ? <span>{b.label}</span> : null}
              </button>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
});
GroupedToolbar.displayName = "GroupedToolbar";
export { GroupedToolbar };
