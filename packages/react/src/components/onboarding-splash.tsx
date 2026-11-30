"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface OnboardingSlide {
  id: string;
  title: string;
  description?: string;
  /** Illustration, icon or image. */
  media?: React.ReactNode;
}

export interface OnboardingSplashProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  slides: OnboardingSlide[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Called by the last slide's button and by Skip. */
  onFinish?: () => void;
  nextLabel?: string;
  finishLabel?: string;
  skipLabel?: string;
}

/** Full-screen intro with slides, page dots, Skip and Next. The dots are buttons. */
const OnboardingSplash = React.forwardRef<HTMLDivElement, OnboardingSplashProps>(
  ({ slides, index, defaultIndex = 0, onIndexChange, onFinish, nextLabel = "Next", finishLabel = "Get started", skipLabel = "Skip", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultIndex);
    const i = Math.min(index ?? inner, slides.length - 1);
    const set = (n: number) => { setInner(n); onIndexChange?.(n); };
    const slide = slides[i];
    const last = i === slides.length - 1;
    if (!slide) return null;
    return (
      <div ref={ref} role="region" aria-roledescription="carousel" aria-label="Introduction" className={cn("flex min-h-[28rem] flex-col bg-background p-6 text-foreground", className)} {...props}>
        <div className="flex h-8 justify-end">
          {!last ? <button type="button" onClick={() => onFinish?.()} className="rounded-md px-2 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{skipLabel}</button> : null}
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center" aria-live="polite" data-slide={slide.id}>
          {slide.media ? <div className="grid size-40 place-items-center rounded-3xl bg-muted">{slide.media}</div> : null}
          <h2 className="text-2xl font-bold tracking-tight">{slide.title}</h2>
          {slide.description ? <p className="max-w-xs text-sm text-muted-foreground">{slide.description}</p> : null}
        </div>
        <div className="flex justify-center gap-2 py-4" role="group" aria-label="Slides">
          {slides.map((s, n) => (
            <button key={s.id} type="button" aria-label={`Slide ${n + 1} of ${slides.length}`} aria-current={n === i ? "true" : undefined} onClick={() => set(n)} className={cn("h-2 rounded-full transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40")} />
          ))}
        </div>
        <Button onClick={() => (last ? onFinish?.() : set(i + 1))}>{last ? finishLabel : nextLabel}</Button>
      </div>
    );
  }
);
OnboardingSplash.displayName = "OnboardingSplash";
export { OnboardingSplash };
