"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, bentoImg, BentoFlashIcon, BentoMoonIcon, BentoShieldIcon, BentoRocketIcon } from "./bento-shared";

export interface BentoFeatureItem {
  /** Tile icon. Defaults to a built-in stroke icon. */
  icon?: React.ReactNode;
  title: string;
  text: string;
  /** Hero tile spanning 2x2 with an image. */
  big?: boolean;
  /** Image for the hero tile. */
  imageSrc?: string;
  imageAlt?: string;
}

export interface BentoFeaturesProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Feature tiles. First tile may set big for the 2x2 hero. */
  features?: BentoFeatureItem[];
}

const DEFAULT_FEATURES: BentoFeatureItem[] = [
  { icon: <BentoFlashIcon size={22} />, title: "Instant interactions", text: "Springs and gestures tuned by hand. No CSS-approximation feel.", big: true },
  { icon: <BentoMoonIcon />, title: "True dark mode", text: "Every pixel reads theme tokens." },
  { icon: <BentoShieldIcon />, title: "Accessible by default", text: "Keyboard, focus rings, ARIA roles." },
  { icon: <BentoRocketIcon />, title: "Zero install", text: "Copy the file. Nothing else." },
];

/** Feature bento grid: one 2x2 hero tile with an image plus compact feature tiles. */
const BentoFeatures = React.forwardRef<HTMLElement, BentoFeaturesProps>(
  ({ features = DEFAULT_FEATURES, className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Feature bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {features.map((f) => (
          <article
            key={f.title}
            className={cn(
              "group p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5",
              BENTO_TILE,
              f.big && "col-span-2 row-span-2 flex flex-col justify-between"
            )}
          >
            <div>
              <span className={cn("flex items-center justify-center rounded-md bg-primary/10 text-primary", f.big ? "h-11 w-11" : "h-9 w-9")}>
                {f.icon}
              </span>
              <h3 className={cn("mt-3 font-bold text-foreground", f.big ? "text-base sm:text-lg" : "text-sm")}>{f.title}</h3>
              <p className={cn("mt-1 leading-snug text-muted-foreground", f.big ? "text-sm" : "text-xs")}>{f.text}</p>
            </div>
            {f.big && (
              <div className="mt-4 overflow-hidden rounded-md border border-border bg-muted/60">
                <img
                  src={f.imageSrc ?? bentoImg("goat-museum", 640, 300)}
                  alt={f.imageAlt ?? "Component preview"}
                  loading="lazy"
                  className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
);
BentoFeatures.displayName = "BentoFeatures";

export { BentoFeatures };
