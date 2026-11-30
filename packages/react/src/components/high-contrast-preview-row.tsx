"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface HighContrastPreviewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  /** What you are previewing. It is drawn with a black and white token set while on. */
  children?: React.ReactNode;
}

/** The theme variables a preview area gets while high contrast is on: pure black surface, white text and borders, yellow for the primary and the focus ring. No navy, no purple. */
export const HIGH_CONTRAST_VARS: Record<string, string> = {
  "--goat-background": "0 0% 0%", "--goat-foreground": "0 0% 100%",
  "--goat-card": "0 0% 0%", "--goat-card-foreground": "0 0% 100%",
  "--goat-popover": "0 0% 0%", "--goat-popover-foreground": "0 0% 100%",
  "--goat-muted": "0 0% 8%", "--goat-muted-foreground": "0 0% 100%",
  "--goat-border": "0 0% 100%", "--goat-input": "0 0% 100%",
  "--goat-primary": "54 100% 50%", "--goat-primary-foreground": "0 0% 0%",
  "--goat-ring": "54 100% 50%",
};

/** Switch row that previews a high contrast look on the content you pass in, without changing the rest of the page. It notes when the device already asks for more contrast. A preview aid for designers, not a replacement for supporting the forced-colors and prefers-contrast settings. */
export function HighContrastPreviewRow({ checked, defaultChecked = false, onCheckedChange, label = "Preview high contrast", children, className, ...props }: HighContrastPreviewRowProps) {
  const [on, setOn] = useControllable<boolean>(checked, defaultChecked, onCheckedChange);
  const [sys, setSys] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-contrast: more)");
    setSys(mq.matches);
    const f = () => setSys(mq.matches);
    mq.addEventListener?.("change", f);
    return () => mq.removeEventListener?.("change", f);
  }, []);
  const id = React.useId();
  return (
    <div className={cn("space-y-3", className)} {...props}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p id={id} className="text-sm font-medium">{label}</p>
          {sys && <p className="text-xs text-muted-foreground">Your device already asks for more contrast.</p>}
        </div>
        <button type="button" role="switch" aria-checked={on} aria-labelledby={id} onClick={() => setOn(!on)} className="relative inline-flex h-11 w-14 shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring">
          <span aria-hidden className={cn("relative inline-flex h-6 w-10 rounded-full border border-border transition-colors motion-reduce:transition-none", on ? "bg-primary" : "bg-muted")}>
            <span className={cn("absolute top-0.5 size-[18px] rounded-full bg-background shadow transition-transform motion-reduce:transition-none", on ? "translate-x-[18px]" : "translate-x-0.5")} />
          </span>
        </button>
      </div>
      {children !== undefined && (
        <div data-high-contrast={on || undefined} className="rounded-xl border border-border bg-background p-4 text-foreground" style={on ? (HIGH_CONTRAST_VARS as React.CSSProperties) : undefined}>{children}</div>
      )}
    </div>
  );
}
