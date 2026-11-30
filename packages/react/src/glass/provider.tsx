"use client";

import { useEffect, useState } from "react";

/* Shared SVG optical refraction engine. Mount once at the app root.
   Injects hidden filters #lg-pill #lg-card #lg-circle #lg-bar. Each filter reads a
   generated normal map (R = x curvature, G = y curvature, neutral #808000 in the
   centre, ramping over the outer 20% rim) and displaces the backdrop through three
   channels with slightly different strengths (chromatic dispersion 1 to 2.5px). */

export type LensKind = "pill" | "card" | "circle" | "bar";
const SIZE = 256;
const RIM = 0.2; // outer 20% of the shortest side bends the backdrop

/* radius as a fraction of the half-size of the 256px square map */
const RADIUS: Record<LensKind, number> = { pill: 1, card: 0.28, circle: 1, bar: 0.5 };

export function buildNormalMap(kind: LensKind): string {
  const c = document.createElement("canvas");
  c.width = c.height = SIZE;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(SIZE, SIZE);
  const half = SIZE / 2;
  const r = RADIUS[kind] * half;
  const rim = RIM * SIZE;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const px = x + 0.5 - half, py = y + 0.5 - half;
      // signed distance to a rounded square of half-size `half` and corner radius r
      const qx = Math.abs(px) - (half - r), qy = Math.abs(py) - (half - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
      const outside = Math.hypot(ox, oy);
      const d = outside + Math.min(Math.max(qx, qy), 0) - r; // negative inside
      const depth = -d; // distance from the edge going inward
      let nx = 0, ny = 0;
      if (depth >= 0 && depth < rim) {
        const t = 1 - depth / rim; // 1 at the edge, 0 where the flat centre starts
        const prof = Math.pow(t, 2.2); // sharp ramp toward the silhouette
        let gx = qx > 0 ? ox : 0, gy = qy > 0 ? oy : 0;
        if (gx === 0 && gy === 0) { if (qx > qy) gx = 1; else gy = 1; }
        const gl = Math.hypot(gx, gy) || 1;
        nx = (gx / gl) * Math.sign(px) * prof;
        ny = (gy / gl) * Math.sign(py) * prof;
      }
      const i = (y * SIZE + x) * 4;
      img.data[i] = Math.round(128 - nx * 127);
      img.data[i + 1] = Math.round(128 - ny * 127);
      img.data[i + 2] = 0;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL("image/png");
}

const KINDS: LensKind[] = ["pill", "card", "circle", "bar"];
/* strength per channel: red bends least, blue most, so edges split red/cyan */
const SCALE = { r: 0.085, g: 0.094, b: 0.103 };

export function LiquidGlassProvider({ children }: { children?: React.ReactNode }) {
  const [maps, setMaps] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    const m: Record<string, string> = {};
    for (const k of KINDS) {
      const url = buildNormalMap(k);
      if (url) m[k] = url;
    }
    if (Object.keys(m).length) setMaps(m);
  }, []);
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          {maps && KINDS.map((k) => (
            <filter key={k} id={"lg-" + k} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              <feImage href={maps[k]} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={SCALE.r} xChannelSelector="R" yChannelSelector="G" result="dr" />
              <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cr" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={SCALE.g} xChannelSelector="R" yChannelSelector="G" result="dg" />
              <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cg" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={SCALE.b} xChannelSelector="R" yChannelSelector="G" result="db" />
              <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cb" />
              <feBlend in="cr" in2="cg" mode="screen" result="rg" />
              <feBlend in="rg" in2="cb" mode="screen" />
            </filter>
          ))}
        </defs>
      </svg>
      {children}
    </>
  );
}
