"use client";

import * as React from "react";
import "./BackgroundsBatchB.css";

/* Local stage helpers (batch files are self-contained) */
function Stage({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="gu-bgb-stage" role="img" aria-label={label}>
      {children}
    </div>
  );
}

function Sample({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="gu-bgb-sample">
      <p className="gu-bgb-sample-title">{title}</p>
      <p className="gu-bgb-sample-sub">{sub}</p>
    </div>
  );
}

/* =========================================================
   SunburstRaysBackground — soft rays fanning from the top
   ========================================================= */
export function SunburstRaysBackground() {
  return (
    <Stage label="Sunburst rays background">
      <div className="gu-bgb-rays" aria-hidden="true" />
      <Sample title="Sunburst rays" sub="Soft rays fan out from the top edge, tinted by your tokens." />
    </Stage>
  );
}

/* =========================================================
   PixelDissolveBackground — checker field fading at edges
   ========================================================= */
export function PixelDissolveBackground() {
  return (
    <Stage label="Pixel dissolve background">
      <div className="gu-bgb-pixels" aria-hidden="true" />
      <Sample title="Pixel dissolve" sub="A pixel field that dissolves toward the edges." />
    </Stage>
  );
}
