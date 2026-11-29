"use client";

import * as React from "react";

const MIN = 0;
const MAX = 100;
const START = -135;
const END = 135;
const TICKS = 29;

function angleToValue(angle: number) {
  const clamped = Math.max(START, Math.min(END, angle));
  return Math.round(((clamped - START) / (END - START)) * (MAX - MIN) + MIN);
}

export default function SliderDial() {
  const [value, setValue] = React.useState(40);
  const [dragging, setDragging] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const angle = START + ((value - MIN) / (MAX - MIN)) * (END - START);

  const fromPointer = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = clientX - (r.left + r.width / 2);
    const dy = clientY - (r.top + r.height / 2);
    let deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
    deg = Math.max(-180, Math.min(180, deg));
    if (deg < START - 22 && deg < -90) deg = START;
    if (deg > END + 22 && deg > 90) deg = END;
    setValue(angleToValue(deg));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    fromPointer(e.clientX, e.clientY);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) fromPointer(e.clientX, e.clientY);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setValue((v) => Math.min(MAX, v + step)); }
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setValue((v) => Math.max(MIN, v - step)); }
    if (e.key === "Home") { e.preventDefault(); setValue(MIN); }
    if (e.key === "End") { e.preventDefault(); setValue(MAX); }
  };

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium break-words">Master volume</p>
            <p className="text-xs text-muted-foreground tabular-nums" aria-live="polite">{value}%</p>
          </div>
          <div
            ref={ref}
            role="slider"
            tabIndex={0}
            aria-label="Master volume"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={value}
            aria-orientation="horizontal"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onKeyDown={onKeyDown}
            className="relative mx-auto mt-4 size-44 cursor-grab touch-none rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:cursor-grabbing"
          >
            {Array.from({ length: TICKS }, (_, i) => {
              const a = START + (i / (TICKS - 1)) * (END - START);
              const on = a <= angle;
              return (
                <span
                  key={i}
                  aria-hidden
                  className={`absolute top-0 left-1/2 h-2 w-0.5 -translate-x-1/2 rounded-full transition-colors duration-150 ${on ? "bg-primary" : "bg-border"}`}
                  style={{ transform: `rotate(${a}deg)`, transformOrigin: "1px 88px" }}
                />
              );
            })}
            <span
              aria-hidden
              className="absolute inset-4 rounded-full border border-border bg-secondary shadow-inner"
            />
            <span
              aria-hidden
              className="absolute inset-4 rounded-full transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span className="absolute top-1.5 left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-primary" />
            </span>
            <span aria-hidden className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-semibold tabular-nums transition-transform duration-150 ${dragging ? "scale-110" : ""} motion-reduce:transition-none motion-reduce:transform-none`}>{value}</span>
            </span>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground break-words">Drag the dial, or use arrow keys. Shift for fine steps.</p>
        </div>
      </div>
    </section>
  );
}
