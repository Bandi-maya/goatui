import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface AnalogTime {
  hour: number; // 1..12
  minute: number; // 0..59
  pm: boolean;
}

export interface TimeAnalogClockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: AnalogTime;
  defaultValue?: AnalogTime;
  onChange?: (value: AnalogTime) => void;
  title?: string;
}

function ang(x: number, y: number, cx: number, cy: number) {
  return ((Math.atan2(x - cx, -(y - cy)) * 180) / Math.PI + 360) % 360;
}

/** Migration of gallery TimeAnalogClock (app/components/ui/time-analog-clock). Draggable analog clock face. */
export const TimeAnalogClock = React.forwardRef<HTMLDivElement, TimeAnalogClockProps>(function TimeAnalogClock(
  { className, value, defaultValue = { hour: 10, minute: 30, pm: false }, onChange, title = "Pick a time", ...props }, ref
) {
  const [time, setTime] = useControllable<AnalogTime>(value, defaultValue, onChange);
  const [dragging, setDragging] = React.useState(false);
  const faceRef = React.useRef<HTMLDivElement>(null);
  const { hour: h, minute: m, pm } = time;

  const hourDeg = ((h % 12) + m / 60) * 30;
  const minDeg = m * 6;

  const fromPointer = (clientX: number, clientY: number) => {
    const el = faceRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const radius = Math.hypot(clientX - cx, clientY - cy) / (r.width / 2);
    const a = ang(clientX, clientY, cx, cy);
    if (radius > 0.55) {
      setTime({ ...time, minute: Math.round(a / 6) % 60 });
    } else {
      const hour = Math.round(a / 30) % 12;
      setTime({ ...time, hour: hour === 0 ? 12 : hour });
    }
  };

  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-[10px] border border-border bg-card p-4 text-foreground", className)} {...props}>
      <p className="text-sm font-medium break-words">{title}</p>
      <div
        ref={faceRef}
        role="group"
        tabIndex={0}
        aria-label={`Clock, ${h}:${String(m).padStart(2, "0")} ${pm ? "PM" : "AM"}. Arrow keys move minutes, Page Up and Down move hours.`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); fromPointer(e.clientX, e.clientY); }}
        onPointerMove={(e) => { if (dragging) fromPointer(e.clientX, e.clientY); }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 5 : 1;
          if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setTime({ ...time, minute: (m + step) % 60 }); }
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setTime({ ...time, minute: (m - step + 60) % 60 }); }
          if (e.key === "PageUp") { e.preventDefault(); setTime({ ...time, hour: (h % 12) + 1 }); }
          if (e.key === "PageDown") { e.preventDefault(); setTime({ ...time, hour: ((h + 10) % 12) + 1 }); }
        }}
        className={cn("relative mx-auto mt-4 size-52 cursor-pointer touch-none select-none rounded-full border border-border bg-secondary shadow-inner", FOCUS_RING)}
      >
        {Array.from({ length: 12 }, (_, i) => {
          const n = i + 1;
          const a = (n * 30 * Math.PI) / 180;
          return (
            <span
              key={n}
              aria-hidden
              className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-xs font-medium tabular-nums text-muted-foreground"
              style={{ left: `${50 + 40 * Math.sin(a)}%`, top: `${50 - 40 * Math.cos(a)}%` }}
            >
              {n}
            </span>
          );
        })}
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[26%] w-1 origin-bottom -translate-x-1/2 rounded-full bg-foreground transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hourDeg}deg)`, transformOrigin: "50% 100%" }}
        />
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[38%] w-0.5 origin-bottom -translate-x-1/2 rounded-full bg-primary transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${minDeg}deg)`, transformOrigin: "50% 100%" }}
        />
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="font-serif text-xl tabular-nums">{h}:{String(m).padStart(2, "0")}</span>
        <button
          type="button"
          onClick={() => setTime({ ...time, pm: !pm })}
          aria-label="Toggle AM/PM"
          className={cn("rounded-md border border-border px-2 py-1 text-xs font-bold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
        >
          {pm ? "PM" : "AM"}
        </button>
      </div>
    </div>
  );
});
