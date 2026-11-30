"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpringDetentModalProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onClose" | "title"> {
  defaultOpen?: boolean;
  title?: string;
  noteLabel?: string;
  body?: string;
  onClose?: () => void;
}

/** Bottom sheet with spring entrance, drag-to-dismiss past a detent, Escape and backdrop close. */
const SpringDetentModal = React.forwardRef<HTMLDivElement, SpringDetentModalProps>(
  (
    {
      defaultOpen = true,
      title = "Publish component",
      noteLabel = "Release note",
      body = "Publishes this variant to the catalog with its current tokens, motion and validation rules. Drag the sheet down or press Escape to cancel.",
      onClose,
      className,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(defaultOpen);
    const [dy, setDy] = React.useState(0);
    const [closing, setClosing] = React.useState(false);
    const drag = React.useRef<{ startY: number; active: boolean } | null>(null);
    const close = React.useCallback(() => {
      setClosing(true);
      setTimeout(() => {
        setOpen(false);
        setClosing(false);
        setDy(0);
        onClose?.();
      }, 240);
    }, [onClose]);
    React.useEffect(() => {
      if (!open) return;
      const key = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      window.addEventListener("keydown", key);
      return () => window.removeEventListener("keydown", key);
    }, [open, close]);
    const grabDown = (e: React.PointerEvent<HTMLDivElement>) => {
      drag.current = { startY: e.clientY, active: true };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };
    const grabMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!drag.current?.active) return;
      setDy(Math.max(0, e.clientY - drag.current.startY));
    };
    const grabUp = () => {
      if (!drag.current?.active) return;
      drag.current.active = false;
      if (dy > 90) close();
      else setDy(0);
    };
    return (
      <div
        ref={ref}
        className={cn("relative mx-auto grid min-h-[290px] w-full max-w-[380px] min-w-0 place-items-center overflow-hidden rounded-[10px] bg-secondary", className)}
        {...props}
      >
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-11 rounded-[10px] bg-foreground px-5 py-[11px] text-[13.5px] font-semibold text-background shadow-[0_10px_24px_-12px_rgba(23,35,53,0.35)] transition-transform duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          >
            Open modal
          </button>
        )}
        {open && (
          <div className="absolute inset-0 grid items-end" role="dialog" aria-modal="true" aria-label={title}>
            <div
              className={cn("absolute inset-0 bg-[#17233552]", closing ? "animate-[goat-hmo-fade-out_0.24s_ease_both]" : "animate-[goat-hmo-fade_0.3s_ease_both]", "motion-reduce:animate-none")}
              onClick={close}
            />
            <div
              className={cn(
                "relative rounded-t-[14px] border border-b-0 border-border bg-popover px-[18px] pb-[18px] pt-1 shadow-[0_-18px_44px_-18px_rgba(23,35,53,0.35)]",
                dy > 0
                  ? ""
                  : closing
                    ? "animate-[goat-hmo-fall_0.24s_cubic-bezier(0.5,0,0.75,0)_both]"
                    : "animate-[goat-hmo-rise_0.55s_cubic-bezier(0.34,1.3,0.64,1)_both]",
                "motion-reduce:animate-none"
              )}
              style={dy > 0 ? { transform: `translateY(${dy}px)` } : undefined}
            >
              <div
                className="grid cursor-grab touch-none place-items-center pb-2.5 pt-2 active:cursor-grabbing"
                onPointerDown={grabDown}
                onPointerMove={grabMove}
                onPointerUp={grabUp}
                onPointerCancel={grabUp}
                aria-hidden="true"
              >
                <span className="h-1 w-[38px] rounded-sm bg-border" />
              </div>
              <h3 className="mb-1.5 mt-0.5 text-[15px] font-semibold tracking-[-0.01em] text-foreground">{title}</h3>
              <p className="mb-3 mt-0 text-[12.5px] leading-relaxed text-muted-foreground">{body}</p>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-foreground" htmlFor="hmo-note">
                {noteLabel}
              </label>
              <input
                id="hmo-note"
                placeholder="What changed?"
                defaultValue="Spring entrance, drag-to-dismiss"
                className="box-border w-full rounded-[10px] border border-border bg-card px-[11px] py-[9px] text-[13px] text-foreground outline-none transition-[border-color,box-shadow] duration-200 focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]"
              />
              <div className="mt-3.5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={close}
                  className="min-h-[38px] rounded-[10px] border border-border bg-card px-[15px] py-[9px] text-[13px] font-semibold text-foreground transition-all duration-200 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="min-h-[38px] rounded-[10px] border border-transparent bg-primary px-[15px] py-[9px] text-[13px] font-semibold text-white transition-all duration-200 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                >
                  Publish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);
SpringDetentModal.displayName = "SpringDetentModal";

export { SpringDetentModal };
