"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SwirlBackgroundProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  sub?: string;
  label?: string;
}

function token(el: HTMLElement, name: string, fallback: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  return v || fallback;
}

/** Fourteen canvas spiral arms rotating almost too slowly to notice. */
const SwirlBackground = React.forwardRef<HTMLDivElement, SwirlBackgroundProps>(
  ({ title = "Swirl", sub = "Fourteen spiral arms turning almost too slowly to notice.", label = "Swirl background", className, children, ...props }, ref) => {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
    React.useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const S = 480;
      canvas.width = S;
      canvas.height = S;
      const fg = token(canvas, "--foreground", "222 47% 11%");
      ctx.clearRect(0, 0, S, S);
      const cx = S / 2;
      const cy = S / 2;
      const arms = 14;
      for (let k = 0; k < arms; k++) {
        ctx.beginPath();
        for (let th = 0; th <= Math.PI * 2.4; th += 0.05) {
          const r = 6 + 34 * th;
          const a = th + (k / arms) * Math.PI * 2;
          const x = cx + r * Math.cos(a);
          const y = cy + r * Math.sin(a);
          if (th === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsl(${fg} / 0.09)`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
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
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[1] aspect-square w-[150%] animate-[goat-bgc-swirl-rotate_60s_linear_infinite] motion-reduce:animate-none"
          aria-hidden="true"
        />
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
SwirlBackground.displayName = "SwirlBackground";

export { SwirlBackground };
