"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type PreviewDevice = "phone" | "tablet" | "desktop";
export interface FormPreviewFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  device?: PreviewDevice;
  defaultDevice?: PreviewDevice;
  onDeviceChange?: (device: PreviewDevice) => void;
  /** Frame widths in px. Desktop fills the space. */
  widths?: { phone: number; tablet: number };
  children?: React.ReactNode;
}

const DEVICES: Array<[PreviewDevice, string]> = [["phone", "Phone"], ["tablet", "Tablet"], ["desktop", "Desktop"]];

/** Preview a form at phone, tablet or desktop width. A radio group switches the device and the frame resizes, without animation when motion is reduced. */
const FormPreviewFrame = React.forwardRef<HTMLDivElement, FormPreviewFrameProps>(
  ({ device, defaultDevice = "desktop", onDeviceChange, widths = { phone: 360, tablet: 768 }, children, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<PreviewDevice>(defaultDevice);
    const cur = device ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const pick = (d: PreviewDevice) => { setInner(d); onDeviceChange?.(d); };
    const key = (e: React.KeyboardEvent, i: number) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = DEVICES[(i + d + 3) % 3][0];
      pick(n);
      requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-device="${n}"]`)?.focus());
    };
    const w = cur === "desktop" ? "100%" : `${widths[cur]}px`;
    return (
      <div ref={ref} className={cn("grid gap-3", className)} {...props}>
        <div ref={root} role="radiogroup" aria-label="Preview device" className="inline-flex w-fit rounded-lg border border-border bg-muted p-0.5">
          {DEVICES.map(([id, label], i) => (
            <button key={id} type="button" role="radio" data-device={id} aria-checked={cur === id} tabIndex={cur === id ? 0 : -1} onClick={() => pick(id)} onKeyDown={(e) => key(e, i)}
              className={cn("rounded-md px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur === id ? "bg-card font-medium shadow-sm" : "text-muted-foreground hover:text-foreground")}>{label}</button>
          ))}
        </div>
        <div className="overflow-x-auto rounded-lg border border-border bg-muted/50 p-3">
          <div data-frame data-device={cur} className="mx-auto max-w-full overflow-hidden rounded-md border border-border bg-card p-4 text-card-foreground transition-[width] duration-200 motion-reduce:transition-none" style={{ width: w }}>
            {children}
          </div>
        </div>
      </div>
    );
  }
);
FormPreviewFrame.displayName = "FormPreviewFrame";
export { FormPreviewFrame };
