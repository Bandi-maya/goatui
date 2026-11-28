"use client";

import React, { useCallback, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc } from "./liquid-glass";

/* Liquid glass media blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED:
   image card, audio row, upload dropzone.
   Colours for text/icons come only from site theme variables; visuals live
   in GlassMediaFamily.css. */

export function GlassImageCard() {
  const [liked, setLiked] = useState(false);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = Math.min(W / 2 - 24, 240), hh = 95;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 22), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    // like lens tracks the heart button: bar spans min(W-48, 432), heart 34px at its right end, 16px up
    const barW = Math.min(W - 48, 432);
    const r = 17, lx = W / 2 + barW / 2 - 17, ly = H - 33;
    if (liked) glass4({ sdf: sdfCirc(lx, ly, r), x0: lx - r - 24, y0: ly - r - 24, x1: lx + r + 24, y1: ly + r + 24, ...RECIPES.capSel });
  }, [liked]);
  return (
    <figure className="gm2-card">
      <GlassStage height={210} draw={draw} ariaLabel="Abstract glass gradient artwork">
        <div className="gm2-card-bar">
          <div className="gm2-card-text">
            <strong>Aurora study 04</strong>
            <span>Canvas render - 800 x 600</span>
          </div>
          <button
            className={"gm2-like gm2-ink" + (liked ? " on" : "")}
            aria-pressed={liked}
            aria-label="Like"
            onClick={() => setLiked(!liked)}
          >
            <svg viewBox="0 0 20 20" fill={liked ? "currentColor" : "none"}>
              <path d="M10 17s-6.5-4.1-6.5-9A3.5 3.5 0 0 1 10 5.7 3.5 3.5 0 0 1 16.5 8c0 4.9-6.5 9-6.5 9Z" />
            </svg>
          </button>
        </div>
      </GlassStage>
    </figure>
  );
}

export function GlassAudioRow() {
  const [playing, setPlaying] = useState(false);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 16, hh = 30;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, hh), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
    const r = 23, cx = 46;
    glass4({ sdf: sdfCirc(cx, cy, r), x0: cx - r - 24, y0: cy - r - 24, x1: cx + r + 24, y1: cy + r + 24, ...RECIPES.cap });
  }, []);
  return (
    <GlassStage height={84} draw={draw} ariaLabel="Audio player row">
      <button
        className="gm2-play gm2-ink"
        aria-label={playing ? "Pause" : "Play"}
        aria-pressed={playing}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? (
          <svg viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2.5" width="3.4" height="11" rx="1"/><rect x="9.6" y="2.5" width="3.4" height="11" rx="1"/></svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 2.8v10.4c0 .8.9 1.3 1.6.9l8-5.2c.6-.4.6-1.4 0-1.8l-8-5.2c-.7-.4-1.6.1-1.6.9Z"/></svg>
        )}
      </button>
      <div className="gm2-track gm2-ink">
        <strong>glass-theme-demo.mp3</strong>
        <div className="gm2-bars" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={playing ? "gm2-bar play" : "gm2-bar"} style={{ animationDelay: (i % 7) * 90 + "ms", height: 6 + ((i * 37) % 14) + "px" }} />
          ))}
        </div>
      </div>
      <span className="gm2-time gm2-ink">0:42</span>
    </GlassStage>
  );
}

export function GlassUploadZone() {
  const [file, setFile] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 24, hh = 61;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 18), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gm2-zone-wrap">
      <GlassStage height={150} draw={draw} ariaLabel="Upload dropzone">
        <button
          className="gm2-zone gm2-ink"
          onClick={() => inputRef.current?.click()}
          aria-label="Upload a file"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
            <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>
          <strong>{file ?? "Drop a component file"}</strong>
          <span>or click to browse - .tsx up to 2 MB</span>
        </button>
      </GlassStage>
      <input
        ref={inputRef}
        type="file"
        className="gm2-hidden"
        aria-hidden="true"
        tabIndex={-1}
        onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)}
      />
    </div>
  );
}
