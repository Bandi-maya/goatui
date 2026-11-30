"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassImageCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Image URL. Without it a neutral placeholder shows. */
  src?: string;
  /** Alt text. Use "" if the image is decorative. */
  alt: string;
  title: string;
  subtitle?: string;
  liked?: boolean;
  defaultLiked?: boolean;
  /** Shows the like button when set. */
  onLikedChange?: (liked: boolean) => void;
  /** Image height in px. Default 160. */
  imageHeight?: number;
}

/** Image card with a glass caption bar and an optional like toggle. */
export function GlassImageCard({ src, alt, title, subtitle, liked, defaultLiked = false, onLikedChange, imageHeight = 160, className, ...props }: GlassImageCardProps) {
  const [on, setOn] = useControllable(liked, defaultLiked, onLikedChange);
  return (
    <figure className={cn("relative m-0 w-full max-w-md overflow-hidden rounded-[22px] bg-black", className)} {...props}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="block w-full object-cover" style={{ height: imageHeight }} />
      ) : (
        <div role={alt ? "img" : undefined} aria-label={alt || undefined} className="w-full bg-white/25" style={{ height: imageHeight }} />
      )}
      <GlassSurface radius={18} className="absolute inset-x-3 bottom-3">
        <figcaption className="flex items-center justify-between gap-3 py-2 pl-4 pr-2">
          <div className="min-w-0">
            <strong className="block truncate text-sm">{title}</strong>
            {subtitle && <span className="block truncate text-xs text-white/65">{subtitle}</span>}
          </div>
          {onLikedChange && (
            <button type="button" aria-pressed={on} aria-label="Like" onClick={() => setOn(!on)} className={cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus)}>
              <svg viewBox="0 0 20 20" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d="M10 17s-6.5-4.1-6.5-9A3.5 3.5 0 0 1 10 5.7 3.5 3.5 0 0 1 16.5 8c0 4.9-6.5 9-6.5 9Z" /></svg>
            </button>
          )}
        </figcaption>
      </GlassSurface>
    </figure>
  );
}
