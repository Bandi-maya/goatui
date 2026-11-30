"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";

export interface WhatsNewSlide {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface WhatsNewModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  slides: readonly WhatsNewSlide[];
  /** Heading for the whole modal, read by screen readers. */
  title?: string;
  /** Called once the last slide's button is pressed. */
  onFinish?: () => void;
  finishLabel?: string;
}

/** Release notes as a short carousel in a dialog. Previous and Next buttons, dots, and a Got it button on the last slide. Arrow keys work inside the dialog. */
function WhatsNewModal({ open, onOpenChange, slides, title = "What's new", onFinish, finishLabel = "Got it" }: WhatsNewModalProps) {
  const [i, setI] = React.useState(0);
  React.useEffect(() => { if (open) setI(0); }, [open]);
  const idx = Math.min(i, Math.max(0, slides.length - 1));
  const s = slides[idx];
  const last = idx >= slides.length - 1;
  const finish = () => { onFinish?.(); onOpenChange?.(false); };
  const btn = "min-h-9 cursor-pointer rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onKeyDown={(e) => { if (e.key === "ArrowRight") setI(Math.min(slides.length - 1, idx + 1)); else if (e.key === "ArrowLeft") setI(Math.max(0, idx - 1)); }}>
        <DialogTitle>{title}</DialogTitle>
        {!s ? <DialogDescription>Nothing new right now.</DialogDescription> : (
          <div aria-roledescription="carousel">
            <div aria-roledescription="slide" aria-label={`${idx + 1} of ${slides.length}`} className="space-y-2">
              {s.imageSrc && <img src={s.imageSrc} alt={s.imageAlt ?? ""} className="aspect-video w-full rounded-lg object-cover" />}
              <h3 className="text-base font-semibold">{s.title}</h3>
              <DialogDescription>{s.description}</DialogDescription>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button type="button" onClick={() => setI(idx - 1)} disabled={idx === 0} className={`${btn} border border-border disabled:cursor-not-allowed disabled:opacity-40`}>Previous</button>
              {slides.length > 1 && (
                <span className="flex gap-1.5" aria-hidden>
                  {slides.map((x, n) => <span key={x.id} data-dot={n === idx ? "active" : "idle"} className={n === idx ? "size-2 rounded-full bg-primary" : "size-2 rounded-full bg-muted"} />)}
                </span>
              )}
              {last ? <button type="button" onClick={finish} className={`${btn} bg-primary text-primary-foreground`}>{finishLabel}</button> : <button type="button" onClick={() => setI(idx + 1)} className={`${btn} bg-primary text-primary-foreground`}>Next</button>}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { WhatsNewModal };
