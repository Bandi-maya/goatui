"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FxX } from "./forms-extras-shared";

export interface SignaturePadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  hint?: string;
  onChange?: (dataUrl: string | null) => void;
}

const SignaturePad = React.forwardRef<HTMLDivElement, SignaturePadProps>(
  ({ className, label = "Signature", hint = "Sign inside the box", onChange, ...props }, ref) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const drawing = React.useRef(false);
    const last = React.useRef<{ x: number; y: number } | null>(null);
    const strokes = React.useRef<ImageData[]>([]);
    const [empty, setEmpty] = React.useState(true);

    const ctx = () => canvasRef.current?.getContext("2d") ?? null;

    React.useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        const c = ctx();
        if (c) {
          c.scale(dpr, dpr);
          c.lineWidth = 2.2;
          c.lineCap = "round";
          c.lineJoin = "round";
          c.strokeStyle = getComputedStyle(canvas).color;
        }
      };
      resize();
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        return () => ro.disconnect();
      }
      return undefined;
    }, []);

    const pos = (e: React.PointerEvent) => {
      const rect = canvasRef.current!.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const down = (e: React.PointerEvent) => {
      const c = ctx();
      if (!c || !canvasRef.current) return;
      const snap = c.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);
      strokes.current.push(snap);
      if (strokes.current.length > 25) strokes.current.shift();
      drawing.current = true;
      last.current = pos(e);
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };
    const move = (e: React.PointerEvent) => {
      if (!drawing.current || !last.current) return;
      const c = ctx();
      if (!c) return;
      const p = pos(e);
      c.beginPath();
      c.moveTo(last.current.x, last.current.y);
      c.lineTo(p.x, p.y);
      c.stroke();
      last.current = p;
      setEmpty(false);
    };
    const up = () => {
      if (!drawing.current) return;
      drawing.current = false;
      last.current = null;
      onChange?.(canvasRef.current?.toDataURL("image/png") ?? null);
    };
    const clear = () => {
      const c = ctx();
      if (c && canvasRef.current) c.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      strokes.current = [];
      setEmpty(true);
      onChange?.(null);
    };
    const undo = () => {
      const c = ctx();
      const prev = strokes.current.pop();
      if (c && prev) {
        c.putImageData(prev, 0, 0);
        if (strokes.current.length === 0) setEmpty(true);
      }
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight text-foreground">{label}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={undo}
              disabled={empty && strokes.current.length === 0}
              className="flex h-8 items-center rounded-full border border-border px-3 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-40"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={clear}
              aria-label="Clear signature"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <FxX size={12} />
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-md border border-dashed border-border bg-muted/30">
          <canvas
            ref={canvasRef}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerLeave={up}
            className="block h-40 w-full touch-none text-foreground"
            aria-label="Signature drawing area"
            role="img"
          />
          {empty && (
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
              {hint}
            </span>
          )}
        </div>
      </div>
    );
  }
);
SignaturePad.displayName = "SignaturePad";

export { SignaturePad };
