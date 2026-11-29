"use client";

import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./EffectsBatchC.css";

/* =========================================================
   PointSphereCanvas — hand-rolled 3D point globe, drag to orbit
   ========================================================= */
const SPHERE_POINTS = 260;

export function PointSphereCanvas() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rm = useReducedMotion();
  const state = useRef({ ry: 0.4, rx: -0.2, on: false, px: 0, py: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const fg = getComputedStyle(canvas).getPropertyValue("--foreground").trim() || "222 47% 11%";
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < SPHERE_POINTS; i++) {
      const y = 1 - (i / (SPHERE_POINTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }

    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(wrap);

    const draw = () => {
      const s = state.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.36;
      const cx = w / 2;
      const cy = h / 2;
      const cosy = Math.cos(s.ry);
      const siny = Math.sin(s.ry);
      const cosx = Math.cos(s.rx);
      const sinx = Math.sin(s.rx);
      for (const [x0, y0, z0] of pts) {
        const x1 = x0 * cosy - z0 * siny;
        const z1 = x0 * siny + z0 * cosy;
        const y1 = y0 * cosx - z1 * sinx;
        const z2 = y0 * sinx + z1 * cosx;
        const p = 2.6 / (2.6 + z2);
        const alpha = 0.16 + 0.62 * ((1 - z2) / 2);
        ctx.beginPath();
        ctx.arc(cx + x1 * R * p, cy + y1 * R * p, Math.max(0.6, 2.1 * p), 0, 6.2832);
        ctx.fillStyle = `hsl(${fg} / ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    draw();
    if (!rm) {
      const loop = () => {
        if (visible && !state.current.on) state.current.ry += 0.0028;
        if (visible) draw();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [rm]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    state.current.on = true;
    state.current.px = e.clientX;
    state.current.py = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.on) return;
    s.ry += (e.clientX - s.px) * 0.006;
    s.rx = Math.max(-1.2, Math.min(1.2, s.rx + (e.clientY - s.py) * 0.006));
    s.px = e.clientX;
    s.py = e.clientY;
  };
  const onUp = () => {
    state.current.on = false;
  };

  return (
    <div
      ref={wrapRef}
      className="gu-fxc-sphere"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label="Rotating 3D point sphere, drag to orbit"
    >
      <canvas ref={canvasRef} className="gu-fxc-sphere-canvas" />
      <span className="gu-fxc-sphere-hint">Drag to orbit</span>
    </div>
  );
}

/* =========================================================
   LiquidGlassLens — true-refraction glass lens: SVG
   feDisplacementMap warp of the content underneath with
   per-channel chromatic shift at the rim, inertia drag,
   keyboard control, reduced-motion fallback
   ========================================================= */
const LENS_PX = 148;
const LENS_MAG = 0.26; // radial magnification strength (content reads ~1.35x)
const LENS_SCALE = Math.round(2 * LENS_MAG * (LENS_PX / 2)); // feDisplacementMap scale

function buildLensDisplacementMap(size: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const R = (size - 1) / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - R) / R; // -1..1
      const ny = (y - R) / R;
      const r = Math.sqrt(nx * nx + ny * ny); // 1 at rim
      let mag = 0;
      if (r > 1e-4 && r <= 1) {
        // radial magnifier: displacement toward the centre grows linearly
        // with radius (uniform magnification), then tapers smoothly to
        // zero at the rim edge so the filtered disc joins the unfiltered
        // content with no seam
        const taper =
          r < 0.85 ? 1 : (1 + Math.cos((Math.PI * (r - 0.85)) / 0.15)) / 2;
        mag = LENS_MAG * r * taper;
      }
      const i = (y * size + x) * 4;
      d[i] = (0.5 - (mag / LENS_MAG) * nx * 0.5) * 255;
      d[i + 1] = (0.5 - (mag / LENS_MAG) * ny * 0.5) * 255;
      d[i + 2] = d[i + 1];
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

export function LiquidGlassLens() {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const filterId = `gu-fxc-lens-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [mapUrl, setMapUrl] = useState("");
  const [warpOk, setWarpOk] = useState(false);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState(false);
  const [pos, setPos] = useState({ x: 0.62, y: 0.42 });
  const grab = useRef({ on: false, dx: 0, dy: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const lastMove = useRef({ x: 0, y: 0, t: 0 });
  const flingRaf = useRef(0);

  useEffect(() => {
    setMapUrl(buildLensDisplacementMap(256));
    setWarpOk(
      typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        (CSS.supports("backdrop-filter", 'url("#gu")') ||
          CSS.supports("-webkit-backdrop-filter", 'url("#gu")'))
    );
    return () => cancelAnimationFrame(flingRaf.current);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((es) => {
      const r = es[0].contentRect;
      setStageSize({ w: r.width, h: r.height });
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  const lensContent = (
    <div className="gu-fxc-lens-content" aria-hidden="true">
      <span className="gu-fxc-lens-grid" />
      <div className="gu-fxc-lens-lines">
        <span className="gu-fxc-lens-line gu-fxc-lens-line-a" />
        <span className="gu-fxc-lens-line gu-fxc-lens-line-b" />
        <span className="gu-fxc-lens-line gu-fxc-lens-line-c" />
        <span className="gu-fxc-lens-line gu-fxc-lens-line-d" />
        <span className="gu-fxc-lens-line gu-fxc-lens-line-e" />
      </div>
      <span className="gu-fxc-lens-dot gu-fxc-lens-dot-a" />
      <span className="gu-fxc-lens-dot gu-fxc-lens-dot-b" />
      <p className="gu-fxc-lens-word">Refraction</p>
    </div>
  );

  const clampPos = (x: number, y: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return { x, y };
    const r = wrap.getBoundingClientRect();
    const mx = Math.min(0.45, 82 / r.width);
    const my = Math.min(0.45, 82 / r.height);
    return {
      x: Math.min(1 - mx, Math.max(mx, x)),
      y: Math.min(1 - my, Math.max(my, y)),
    };
  };

  const stopFling = () => cancelAnimationFrame(flingRaf.current);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    stopFling();
    const r = wrap.getBoundingClientRect();
    grab.current = {
      on: true,
      dx: e.clientX - (r.left + pos.x * r.width),
      dy: e.clientY - (r.top + pos.y * r.height),
    };
    vel.current = { x: 0, y: 0 };
    lastMove.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap || !grab.current.on) return;
    const r = wrap.getBoundingClientRect();
    const now = performance.now();
    const dt = Math.max(1, now - lastMove.current.t);
    vel.current = {
      x: ((e.clientX - lastMove.current.x) / r.width / dt) * 16.7,
      y: ((e.clientY - lastMove.current.y) / r.height / dt) * 16.7,
    };
    lastMove.current = { x: e.clientX, y: e.clientY, t: now };
    setPos(
      clampPos(
        (e.clientX - r.left - grab.current.dx) / r.width,
        (e.clientY - r.top - grab.current.dy) / r.height
      )
    );
  };
  const onUp = () => {
    grab.current.on = false;
    setDragging(false);
    if (reduced) return;
    let vx = vel.current.x;
    let vy = vel.current.y;
    if (Math.hypot(vx, vy) < 0.002) return;
    const tick = () => {
      vx *= 0.94;
      vy *= 0.94;
      setPos((p) => {
        const nx = p.x + vx;
        const ny = p.y + vy;
        const w = wrapRef.current;
        if (w) {
          const r = w.getBoundingClientRect();
          const mx = Math.min(0.45, 82 / r.width);
          const my = Math.min(0.45, 82 / r.height);
          if (nx <= mx || nx >= 1 - mx) vx = 0;
          if (ny <= my || ny >= 1 - my) vy = 0;
        }
        return clampPos(nx, ny);
      });
      if (Math.hypot(vx, vy) > 0.0004) {
        flingRaf.current = requestAnimationFrame(tick);
      }
    };
    flingRaf.current = requestAnimationFrame(tick);
  };

  return (
    <div ref={wrapRef} className="gu-fxc-lens-stage">
      <svg className="gu-fxc-lens-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id={filterId}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            {mapUrl ? (
              <feImage
                href={mapUrl}
                x="0"
                y="0"
                width={LENS_PX}
                height={LENS_PX}
                preserveAspectRatio="none"
                result="MAP"
              />
            ) : null}
            <feDisplacementMap
              in="SourceGraphic"
              in2="MAP"
              scale={LENS_SCALE}
              xChannelSelector="R"
              yChannelSelector="G"
              result="DISP"
            />
            <feGaussianBlur in="DISP" stdDeviation="0.3" />
          </filter>
        </defs>
      </svg>
      {lensContent}
      <div
        className={`gu-fxc-lens${dragging ? " is-drag" : ""}`}
        style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="slider"
        aria-label="Lens position, drag to move"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos.x * 100)}
        tabIndex={0}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 0.1 : 0.03;
          if (e.key === "ArrowLeft") setPos((p) => clampPos(p.x - step, p.y));
          if (e.key === "ArrowRight") setPos((p) => clampPos(p.x + step, p.y));
          if (e.key === "ArrowUp") setPos((p) => clampPos(p.x, p.y - step));
          if (e.key === "ArrowDown") setPos((p) => clampPos(p.x, p.y + step));
        }}
      >
        {warpOk ? (
          <span
            className="gu-fxc-lens-warp"
            style={{ backdropFilter: `url(#${filterId})` }}
          />
        ) : (
          <span className="gu-fxc-lens-warp gu-fxc-lens-warp-fb">
            <span
              className="gu-fxc-lens-warp-fb-inner"
              style={{
                width: stageSize.w,
                height: stageSize.h,
                left: LENS_PX / 2 - pos.x * stageSize.w,
                top: LENS_PX / 2 - pos.y * stageSize.h,
                transformOrigin: `${pos.x * stageSize.w}px ${pos.y * stageSize.h}px`,
              }}
            >
              {lensContent}
            </span>
          </span>
        )}
        <span className="gu-fxc-lens-rim" />
      </div>
      <span className="gu-fxc-lens-hint">Drag the lens</span>
    </div>
  );
}
