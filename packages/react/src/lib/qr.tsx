"use client";

import * as React from "react";

/** Deterministic 21x21 QR-style matrix from a string or number seed. Decorative, not a real QR encoding. */
export function qrMatrix(seed: string | number, n = 21): boolean[][] {
  let h = 2166136261;
  const text = String(seed);
  for (const c of text) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  const next = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
  const m: boolean[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => next() > 0.52));
  const finder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 7; c++) {
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        m[r0 + r][c0 + c] = edge || core;
      }
  };
  finder(0, 0);
  finder(0, n - 7);
  finder(n - 7, 0);
  return m;
}

export interface QrCodeBlockProps extends React.SVGAttributes<SVGSVGElement> {
  /** Value the pattern is derived from. */
  value: string | number;
  /** Pixel size. Default 92. */
  size?: number;
}

/** A decorative QR-style block, derived deterministically from a value. */
export function QrCodeBlock({ value, size = 92, ...props }: QrCodeBlockProps) {
  const cells = React.useMemo(() => qrMatrix(value), [value]);
  return (
    <svg width={size} height={size} viewBox="0 0 21 21" role="img" aria-label="QR code" {...props}>
      <rect width="21" height="21" className="fill-card" />
      {cells.flatMap((row, r) => row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" className="fill-foreground" /> : null)))}
    </svg>
  );
}
