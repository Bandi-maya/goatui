import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefPhotoAdjust { zoom: number; x: number; y: number }
export interface PrefPhotoCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title" | "defaultValue"> {
  src?: string;
  alt?: string;
  value?: PrefPhotoAdjust;
  defaultValue?: PrefPhotoAdjust;
  onValueChange?: (v: PrefPhotoAdjust) => void;
  onSave?: (v: PrefPhotoAdjust) => void;
  onRemove?: () => void;
  title?: string;
}

const DEFAULT: PrefPhotoAdjust = { zoom: 1, x: 50, y: 50 };

/** Round profile photo with zoom and position sliders. Sliders are native ranges, so keys and touch work. The host crops the real pixels from the saved values. */
const PrefPhotoCard = React.forwardRef<HTMLElement, PrefPhotoCardProps>(({ src, alt = "Profile photo preview", value, defaultValue = DEFAULT, onValueChange, onSave, onRemove, title = "Profile photo", className, ...props }, ref) => {
  const uid = React.useId();
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = (patch: Partial<PrefPhotoAdjust>) => { const n = { ...v, ...patch }; if (value === undefined) setInner(n); onValueChange?.(n); };
  const range = (key: keyof PrefPhotoAdjust, label: string, min: number, max: number, step: number) => (
    <div className="grid gap-1"><label htmlFor={`${uid}-${key}`} className="text-xs font-medium">{label}</label>
      <input id={`${uid}-${key}`} type="range" min={min} max={max} step={step} value={v[key]} disabled={!src} onChange={(e) => set({ [key]: Number(e.target.value) })} className="w-full cursor-pointer" /></div>
  );
  return (
    <section ref={ref} aria-label={title} className={cn("grid max-w-xs gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mx-auto grid size-40 place-items-center overflow-hidden rounded-full border border-border bg-muted text-xs text-muted-foreground">
        {src ? <img src={src} alt={alt} style={{ transform: `scale(${v.zoom})`, objectPosition: `${v.x}% ${v.y}%` }} className="size-full object-cover" /> : <span>No photo</span>}
      </div>
      {range("zoom", "Zoom", 1, 3, 0.1)}
      {range("x", "Left to right", 0, 100, 1)}
      {range("y", "Top to bottom", 0, 100, 1)}
      <div className="flex gap-2">
        {onSave && <button type="button" disabled={!src} onClick={() => onSave(v)} className="min-h-9 cursor-pointer rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">Save</button>}
        {onRemove && src && <button type="button" onClick={onRemove} className="min-h-9 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remove</button>}
      </div>
    </section>
  );
});
PrefPhotoCard.displayName = "PrefPhotoCard";
export { PrefPhotoCard };
