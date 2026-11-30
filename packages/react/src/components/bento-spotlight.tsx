"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoRocketIcon, BentoMoonIcon, BentoShieldIcon, BentoFlashIcon } from "./bento-shared";

export interface BentoSpotlightItem {
  icon?: React.ReactNode;
  title: string;
  text: string;
}

export interface BentoSpotlightProps extends React.ComponentPropsWithoutRef<"section"> {
  items?: BentoSpotlightItem[];
}

const DEFAULT_ITEMS: BentoSpotlightItem[] = [
  { icon: <BentoRocketIcon />, title: "Ship faster", text: "From idea to prod in an afternoon." },
  { icon: <BentoMoonIcon />, title: "Theme aware", text: "Light and dark from one token set." },
  { icon: <BentoShieldIcon />, title: "Type safe", text: "Full TypeScript, no any leaks." },
  { icon: <BentoFlashIcon />, title: "60fps motion", text: "Transform-only animations." },
];

function SpotTile({ item }: { item: BentoSpotlightItem }) {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        ref.current?.style.setProperty("--bx", `${e.clientX - r.left}px`);
        ref.current?.style.setProperty("--by", `${e.clientY - r.top}px`);
      }}
      className="group relative overflow-hidden rounded-md border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "hsl(var(--primary) / 0.12)" }}
      />
      {item.icon && (
        <span className="relative flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">{item.icon}</span>
      )}
      <h3 className="relative mt-3 text-sm font-bold text-foreground">{item.title}</h3>
      <p className="relative mt-1 text-xs leading-snug text-muted-foreground">{item.text}</p>
    </div>
  );
}

/** Spotlight bento: tiles with a pointer-tracked radial glow. */
const BentoSpotlight = React.forwardRef<HTMLElement, BentoSpotlightProps>(
  ({ items = DEFAULT_ITEMS, className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Spotlight bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {items.map((s) => (
          <SpotTile key={s.title} item={s} />
        ))}
      </div>
    </section>
  )
);
BentoSpotlight.displayName = "BentoSpotlight";

export { BentoSpotlight };
