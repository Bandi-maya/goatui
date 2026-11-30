"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DitheredGradientBackgroundProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  sub?: string;
  label?: string;
}

function token(el: HTMLElement, name: string, fallback: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  return v || fallback;
}

/** Ordered Bayer dithering fades the top edge into the page, one-shot render. */
const DitheredGradientBackground = React.forwardRef<HTMLDivElement, DitheredGradientBackgroundProps>(
  ({ title = "Dithered gradient", sub = "Ordered dithering fades the top edge into the page.", label = "Dithered gradient background", className, children, ...props }, ref) => {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
    React.useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const fg = token(canvas, "--foreground", "222 47% 11%");
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ];
      const COLS = 120;
      const ROWS = 60;
      canvas.width = COLS;
      canvas.height = ROWS;
      ctx.clearRect(0, 0, COLS, ROWS);
      ctx.fillStyle = `hsl(${fg} / 0.22)`;
      for (let y = 0; y < ROWS; y++) {
        const v = y / (ROWS - 1);
        for (let x = 0; x < COLS; x++) {
          const threshold = (bayer[y % 4][x % 4] + 0.5) / 16;
          if (v > threshold) ctx.fillRect(x, y, 1, 1);
        }
      }
    }, []);
    return (
      <div
        ref={ref}
        role="img"
        aria-label={label}
        className={cn(
          "relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-[10px] border border-border bg-background px-5 py-10 text-center",
          className
        )}
        {...props}
      >
        <canvas ref={canvasRef} className="absolute inset-0 z-[1] block h-full w-full [image-rendering:pixelated]" aria-hidden="true" />
        <div
          className="relative z-[2] rounded-xl px-4 py-2"
          style={{ background: "hsl(var(--background) / 0.88)" }}
        >
          {children ?? (
            <>
              <p className="m-0 text-[1.05rem] font-bold text-foreground">{title}</p>
              <p className="m-0 mt-1.5 max-w-[42ch] text-[0.82rem] text-muted-foreground">{sub}</p>
            </>
          )}
        </div>
      </div>
    );
  }
);
DitheredGradientBackground.displayName = "DitheredGradientBackground";

export { DitheredGradientBackground };
