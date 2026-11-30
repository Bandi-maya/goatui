"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface VideoQualityOption {
  id: string;
  label: string;
  /** Small text after the label, e.g. "HD". */
  detail?: string;
}

export interface VideoQualityMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Put "auto" first if you want it. */
  options: readonly VideoQualityOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Resolution Auto is using right now. Shown on the "auto" option. */
  autoResolution?: string;
}

/** Quality choices as a vertical radio group. Arrow keys move and select. */
const VideoQualityMenu = React.forwardRef<HTMLDivElement, VideoQualityMenuProps>(({ options, value, defaultValue, onValueChange, autoResolution, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.id);
  const v = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true, vertical: true });
  const hasSel = options.some((o) => o.id === v);
  return (
    <div ref={ref} role="radiogroup" aria-label="Quality" onKeyDown={onKeyDown} className={cn("inline-flex min-w-40 flex-col rounded-xl border border-border bg-card p-1", className)} {...props}>
      {options.map((o, i) => {
        const on = o.id === v;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1} onClick={() => { if (value === undefined) setInner(o.id); onValueChange?.(o.id); }}
            className={cn("flex min-h-9 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary/10 font-medium" : "hover:bg-muted")}>
            <span>{o.label}{o.id === "auto" && autoResolution && <span className="text-muted-foreground"> ({autoResolution})</span>}{o.detail && <sup className="ml-1 text-[10px] text-muted-foreground">{o.detail}</sup>}</span>
            {on && <span aria-hidden>✓</span>}
          </button>
        );
      })}
    </div>
  );
});
VideoQualityMenu.displayName = "VideoQualityMenu";

export { VideoQualityMenu };
