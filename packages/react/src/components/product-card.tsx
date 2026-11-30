"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface ProductColor {
  name: string;
  /** Token background class for the swatch and art tint, for example "bg-primary". */
  swatchClassName: string;
}

export interface ProductCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "color"> {
  title: string;
  price: string;
  badge?: string;
  colors: readonly ProductColor[];
  sizes: readonly (string | number)[];
  color?: number;
  defaultColor?: number;
  onColorChange?: (index: number) => void;
  onAddToBag?: (selection: { color: ProductColor; size: string | number }) => void;
}

/** Swatches retint the art, size chips gate the add-to-bag button. */
const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({ title, price, badge, colors, sizes, color, defaultColor = 0, onColorChange, onAddToBag, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultColor);
    const ci = Math.min(colors.length - 1, Math.max(0, color ?? inner));
    const c = colors[ci];
    const [size, setSize] = React.useState<string | number | null>(null);
    const [added, setAdded] = React.useState(false);
    const pop = useSpring(added ? 1 : 0, { stiffness: 300, damping: 14 });
    if (!c) return null;
    return (
      <div ref={ref} className={cn("w-full max-w-[300px] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md", className)} {...props}>
        <div className={cn("relative grid h-44 place-items-center transition-colors duration-200", c.swatchClassName, "[&>*]:relative")}>
          <i aria-hidden="true" className="absolute inset-0 bg-card/60" />
          <span role="img" aria-label={`${title} in ${c.name}`} className="relative text-lg font-bold">{c.name}</span>
          {badge ? <span className="absolute left-3 top-3 rounded bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">{badge}</span> : null}
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-baseline justify-between">
            <strong>{title}</strong>
            <span className="font-semibold tabular-nums">{price}</span>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Color">
            {colors.map((s, i) => (
              <button
                type="button"
                key={s.name}
                aria-label={s.name}
                aria-pressed={i === ci}
                onClick={() => {
                  if (color === undefined) setInner(i);
                  onColorChange?.(i);
                }}
                className="grid size-11 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <i className={cn("size-6 rounded-full border border-border", s.swatchClassName, i === ci && "ring-2 ring-foreground ring-offset-2 ring-offset-card")} />
              </button>
            ))}
            <span className="text-xs text-muted-foreground">{c.name}</span>
          </div>
          <div className="flex gap-1" role="group" aria-label="Size">
            {sizes.map((n) => (
              <button
                type="button"
                key={String(n)}
                aria-pressed={n === size}
                onClick={() => setSize(n)}
                className={cn(
                  "min-h-11 min-w-11 flex-1 rounded-lg border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  n === size ? "border-foreground bg-foreground text-background" : "border-border"
                )}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={added}
            disabled={size === null && !added}
            style={{ transform: `scale(${(1 + pop * 0.03).toFixed(3)})` }}
            onClick={() => {
              if (!added && size !== null) onAddToBag?.({ color: c, size });
              setAdded(!added);
            }}
            className="min-h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {added ? "In your bag" : size === null ? "Pick a size" : `Add to bag · ${price}`}
          </button>
        </div>
      </div>
    );
  }
);
ProductCard.displayName = "ProductCard";

export { ProductCard };
