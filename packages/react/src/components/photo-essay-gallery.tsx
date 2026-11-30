"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type EssayBlock =
  | { type: "heading"; text: string }
  | { type: "photo"; src: string; alt: string; caption?: string; aspect?: "wide" | "tall" }
  | { type: "quote"; text: string }
  | {
      type: "pair";
      left: { src: string; alt: string; caption?: string };
      right: { src: string; alt: string; caption?: string };
    };

export interface PhotoEssayGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Editorial blocks rendered in order inside a scroll frame. */
  blocks: readonly EssayBlock[];
}

/** Editorial column: full-width photos with pull quotes and mixed sizes. */
const PhotoEssayGallery = React.forwardRef<HTMLElement, PhotoEssayGalleryProps>(
  ({ blocks, className, ...props }, ref) => {
    const photo = (src: string, alt: string, caption: string | undefined, aspect: "wide" | "tall", extra?: string) => (
      <figure className={cn("m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm", extra)}>
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={cn("w-full object-cover", aspect === "wide" ? "aspect-[16/9]" : "aspect-[4/5]")}
        />
        {caption ? <figcaption className="px-3 py-2 text-[10px] text-muted-foreground">{caption}</figcaption> : null}
      </figure>
    );

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Photo essay"}
        {...props}
      >
        <div className="h-96 space-y-4 overflow-y-auto rounded-md border border-border bg-muted/30 p-3 shadow-sm [scrollbar-width:thin]">
          {blocks.map((b, i) => {
            switch (b.type) {
              case "heading":
                return (
                  <p key={i} className="px-1 pt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {b.text}
                  </p>
                );
              case "quote":
                return (
                  <blockquote key={i} className="m-0 border-l-2 border-primary px-3 py-1">
                    <p className="text-sm font-medium italic leading-snug text-foreground">{b.text}</p>
                  </blockquote>
                );
              case "pair":
                return (
                  <div key={i} className="grid grid-cols-2 gap-3">
                    {photo(b.left.src, b.left.alt, b.left.caption, "tall")}
                    {photo(b.right.src, b.right.alt, b.right.caption, "tall", "mt-6")}
                  </div>
                );
              default:
                return <React.Fragment key={i}>{photo(b.src, b.alt, b.caption, b.aspect ?? "wide")}</React.Fragment>;
            }
          })}
        </div>
      </section>
    );
  }
);
PhotoEssayGallery.displayName = "PhotoEssayGallery";

export { PhotoEssayGallery };
