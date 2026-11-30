"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface VideoPosterMorphProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Poster image shown before playback. */
  posterSrc: string;
  /** Video source. */
  videoSrc: string;
  /** Poster alt text. */
  alt?: string;
  /** Aspect ratio class. */
  ratioClassName?: string;
}

/** The poster swells and fades into the playing video when pressed. */
const VideoPosterMorph = React.forwardRef<HTMLDivElement, VideoPosterMorphProps>(
  ({ posterSrc, videoSrc, alt = "Video poster", ratioClassName = "aspect-video", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [playing, setPlaying] = React.useState(false);
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-lg", ratioClassName, className)} {...props}>
        <AnimatePresence initial={false}>
          {!playing ? (
            <motion.button
              key="poster"
              type="button"
              aria-label="Play video"
              className="absolute inset-0 block h-full w-full cursor-pointer"
              onClick={() => setPlaying(true)}
              exit={reduce ? undefined : { scale: 1.06, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <img src={posterSrc} alt={alt} loading="lazy" className="h-full w-full object-cover" />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground"
              >
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" focusable="false">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </motion.button>
          ) : (
            <motion.video
              key="video"
              src={videoSrc}
              poster={posterSrc}
              controls
              autoPlay
              className="absolute inset-0 h-full w-full object-cover"
              initial={reduce ? false : { scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }
);
VideoPosterMorph.displayName = "VideoPosterMorph";

export { VideoPosterMorph };
