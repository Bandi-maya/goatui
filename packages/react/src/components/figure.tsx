import * as React from "react";
import { cn } from "../lib/utils";

export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
  /** Caption under the media. */
  caption?: React.ReactNode;
  /** Credit shown after the caption. */
  credit?: React.ReactNode;
  /** Where the caption sits. Default "below". */
  captionSide?: "below" | "above";
}

/** Figure with a caption and optional credit. Children are the media (img, svg, chart). */
export const Figure = React.forwardRef<HTMLElement, FigureProps>(({ caption, credit, captionSide = "below", className, children, ...props }, ref) => {
  const cap = (caption || credit) && (
    <figcaption className={cn("text-sm text-muted-foreground", captionSide === "below" ? "mt-2" : "mb-2")}>
      {caption}
      {credit && <span className="ml-2 text-xs opacity-80">{credit}</span>}
    </figcaption>
  );
  return (
    <figure ref={ref} className={cn("my-6", className)} {...props}>
      {captionSide === "above" && cap}
      <div className="overflow-hidden rounded-lg [&_img]:h-auto [&_img]:w-full">{children}</div>
      {captionSide === "below" && cap}
    </figure>
  );
});
Figure.displayName = "Figure";
