"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "./BackgroundsBatchC.css";

/* Local stage helpers (batch files are self-contained) */
function Stage({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="gu-bgc-stage" role="img" aria-label={label}>
      {children}
    </div>
  );
}

function Sample({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="gu-bgc-sample">
      <p className="gu-bgc-sample-title">{title}</p>
      <p className="gu-bgc-sample-sub">{sub}</p>
    </div>
  );
}

function token(el: HTMLElement, name: string, fallback: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  return v || fallback;
}

/* =========================================================
   AnimatedMeshBackground — live mesh gradient on a small canvas
   ========================================================= */
export function AnimatedMeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rm = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = 96;
    const H = 96;
    canvas.width = W;
    canvas.height = H;
    const primary = token(canvas, "--primary", "221 83% 53%");
    const blobs = [
      { h: primary, a: 0.42, r: 58, ax: 0.3, ay: 0.22, sx: 0.9, sy: 0.7, p: 0 },
      { h: "178 70% 45%", a: 0.34, r: 54, ax: 0.24, ay: 0.28, sx: 0.6, sy: 0.95, p: 2.1 },
      { h: "205 90% 60%", a: 0.32, r: 52, ax: 0.28, ay: 0.2, sx: 0.75, sy: 0.55, p: 4.2 },
      { h: "190 85% 55%", a: 0.3, r: 46, ax: 0.2, ay: 0.24, sx: 0.5, sy: 0.8, p: 5.6 },
    ];
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver((es) => {
      visible = es[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = `hsl(${token(canvas, "--background", "0 0% 100%")})`;
      ctx.fillRect(0, 0, W, H);
      for (const b of blobs) {
        const x = W * (0.5 + b.ax * Math.cos(t * b.sx + b.p));
        const y = H * (0.5 + b.ay * Math.sin(t * b.sy + b.p * 1.3));
        const g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
        g.addColorStop(0, `hsl(${b.h} / ${b.a})`);
        g.addColorStop(1, `hsl(${b.h} / 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
    };
    draw(0.6);
    if (!rm) {
      const loop = (ms: number) => {
        if (visible) draw(ms / 1400 + 0.6);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [rm]);

  return (
    <Stage label="Animated mesh gradient background">
      <canvas ref={canvasRef} className="gu-bgc-mesh" aria-hidden="true" />
      <Sample title="Animated mesh" sub="Four light sources drift on slow paths, blended live." />
    </Stage>
  );
}

/* =========================================================
   SwirlBackground — canvas spiral arms, slow rotation
   ========================================================= */
export function SwirlBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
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
    <Stage label="Swirl background">
      <canvas ref={canvasRef} className="gu-bgc-swirl" aria-hidden="true" />
      <Sample title="Swirl" sub="Fourteen spiral arms turning almost too slowly to notice." />
    </Stage>
  );
}

/* =========================================================
   DitheredGradientBackground — ordered Bayer dither, one-shot
   ========================================================= */
export function DitheredGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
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
    <Stage label="Dithered gradient background">
      <canvas ref={canvasRef} className="gu-bgc-dither" aria-hidden="true" />
      <Sample title="Dithered gradient" sub="Ordered dithering fades the top edge into the page." />
    </Stage>
  );
}
