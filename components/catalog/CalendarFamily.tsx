"use client";
import "./CalendarFamily.css";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ChevronLeftIcon, ChevronRightIcon, PlusSignIcon, MinusSignIcon,
  RepeatIcon, Calendar01Icon, Clock01Icon,
} from "@hugeicons/core-free-icons";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_S = MONTHS.map((m) => m.slice(0, 3));
const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WD1 = WD.map((d) => d[0]);

function monthMatrix(y: number, m: number): (number | null)[][] {
  // weeks of the month, Monday-first; cells are day numbers or null
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/* v01 · RecurrencePicker — builds a repeat rule: mode, interval, weekday chips, human summary. */
export function RecurrencePicker() {
  const [mode, setMode] = React.useState<"daily" | "weekly" | "monthly">("weekly");
  const [n, setN] = React.useState(1);
  const [days, setDays] = React.useState<number[]>([0, 2]); // Mon, Wed
  const [monthDay, setMonthDay] = React.useState(15);
  const reduced = useReducedMotion();

  const unit = mode === "daily" ? "day" : mode === "weekly" ? "week" : "month";
  const toggleDay = (i: number) =>
    setDays((a) => (a.includes(i) ? (a.length > 1 ? a.filter((d) => d !== i) : a) : [...a, i].sort((x, y) => x - y)));

  const ord = (x: number) => (x % 10 === 1 && x !== 11 ? `${x}st` : x % 10 === 2 && x !== 12 ? `${x}nd` : x % 10 === 3 && x !== 13 ? `${x}rd` : `${x}th`);
  const summary =
    mode === "daily"
      ? n === 1 ? "Repeats every day" : `Repeats every ${n} days`
      : mode === "weekly"
        ? `Repeats ${n === 1 ? "every week" : `every ${n} weeks`} on ${days.map((d) => WD[d]).join(" and ")}`
        : `Repeats ${n === 1 ? "every month" : `every ${n} months`} on the ${ord(monthDay)}`;

  const step = (d: number, v: number, set: (x: number) => void, lo: number, hi: number) => set(clamp(v + d, lo, hi));

  return (
    <div className="cl cl-card">
      <div className="cl-head">
        <span className="cl-label"><HugeiconsIcon icon={RepeatIcon} size={14} strokeWidth={1.5} /> Repeat</span>
      </div>
      <div className="cl-modes" role="radiogroup" aria-label="Repeat mode">
        {(["daily", "weekly", "monthly"] as const).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} className="cl-mode" data-on={mode === m} onClick={() => setMode(m)}>
            {m[0].toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>
      <div className="cl-interval">
        <span className="cl-sub">Every</span>
        <div className="cl-stepper">
          <button type="button" className="cl-stepbtn" aria-label="Decrease interval" onClick={() => step(-1, n, setN, 1, 12)}>
            <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.5} />
          </button>
          <motion.span key={`${mode}-${n}`} className="cl-stepval" initial={reduced ? false : { y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{n}</motion.span>
          <button type="button" className="cl-stepbtn" aria-label="Increase interval" onClick={() => step(1, n, setN, 1, 12)}>
            <HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
          </button>
        </div>
        <span className="cl-sub">{n === 1 ? unit : `${unit}s`}</span>
      </div>
      {mode === "weekly" && (
        <div className="cl-week" role="group" aria-label="On weekdays">
          {WD.map((d, i) => (
            <button key={d} type="button" className="cl-day" data-on={days.includes(i)} aria-pressed={days.includes(i)} aria-label={d} onClick={() => toggleDay(i)}>
              {WD1[i]}
            </button>
          ))}
        </div>
      )}
      {mode === "monthly" && (
        <div className="cl-interval">
          <span className="cl-sub">On day</span>
          <div className="cl-stepper">
            <button type="button" className="cl-stepbtn" aria-label="Earlier day" onClick={() => step(-1, monthDay, setMonthDay, 1, 31)}>
              <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.5} />
            </button>
            <motion.span key={monthDay} className="cl-stepval" initial={reduced ? false : { y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{monthDay}</motion.span>
            <button type="button" className="cl-stepbtn" aria-label="Later day" onClick={() => step(1, monthDay, setMonthDay, 1, 31)}>
              <HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
      <p className="cl-summary">{summary}</p>
    </div>
  );
}

/* v02 · DurationPicker — a length of time, not a clock time: drag-scrub columns + steppers + quick chips. */
export function DurationPicker() {
  const [h, setH] = React.useState(1);
  const [m, setM] = React.useState(30);
  const [s, setS] = React.useState(0);

  const cols: { label: string; max: number; val: number; set: (x: number) => void }[] = [
    { label: "hours", max: 23, val: h, set: setH },
    { label: "min", max: 59, val: m, set: setM },
    { label: "sec", max: 59, val: s, set: setS },
  ];

  const total = h * 3600 + m * 60 + s;
  const chips: { k: string; h: number; m: number }[] = [
    { k: "15m", h: 0, m: 15 }, { k: "30m", h: 0, m: 30 }, { k: "45m", h: 0, m: 45 }, { k: "1h", h: 1, m: 0 }, { k: "2h", h: 2, m: 0 },
  ];

  return (
    <div className="cl cl-card">
      <div className="cl-head">
        <span className="cl-label"><HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={1.5} /> Duration</span>
        <span className="cl-num">{total.toLocaleString()} s</span>
      </div>
      <div className="cl-dur">
        {cols.map((c) => (
          <div className="cl-durcol" key={c.label}>
            <button type="button" className="cl-stepbtn" aria-label={`More ${c.label}`} onClick={() => c.set(clamp(c.val + 1, 0, c.max))}>
              <HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
            </button>
            <div
              className="cl-durval"
              role="spinbutton"
              aria-label={c.label}
              aria-valuemin={0}
              aria-valuemax={c.max}
              aria-valuenow={c.val}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") { e.preventDefault(); c.set(clamp(c.val + 1, 0, c.max)); }
                if (e.key === "ArrowDown") { e.preventDefault(); c.set(clamp(c.val - 1, 0, c.max)); }
              }}
              onPointerDown={(e) => {
                (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                const y0 = e.clientY, v0 = c.val;
                const el = e.currentTarget as HTMLElement;
                el.dataset.scrub = "1";
                const move = (ev: PointerEvent) => c.set(clamp(v0 + Math.round((y0 - ev.clientY) / 18), 0, c.max));
                const up = () => { delete el.dataset.scrub; el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
                el.addEventListener("pointermove", move);
                el.addEventListener("pointerup", up);
                el.addEventListener("pointercancel", up);
              }}
            >
              {String(c.val).padStart(2, "0")}
            </div>
            <button type="button" className="cl-stepbtn" aria-label={`Fewer ${c.label}`} onClick={() => c.set(clamp(c.val - 1, 0, c.max))}>
              <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.5} />
            </button>
            <span className="cl-durlabel">{c.label}</span>
          </div>
        ))}
      </div>
      <div className="cl-chips" role="group" aria-label="Quick durations">
        {chips.map((c) => (
          <button key={c.k} type="button" className="cl-chip" data-on={h === c.h && m === c.m && s === 0} onClick={() => { setH(c.h); setM(c.m); setS(0); }}>
            {c.k}
          </button>
        ))}
      </div>
      <p className="cl-summary">{h > 0 ? `${h} h ` : ""}{m > 0 ? `${m} min ` : ""}{s > 0 ? `${s} sec` : ""}{total === 0 ? "No duration set" : ""}</p>
    </div>
  );
}

/* v03 · DrilldownDatePicker — zoom navigation: decade -> year -> month -> day. */
export function DrilldownDatePicker() {
  const now = new Date();
  const [view, setView] = React.useState({ y: now.getFullYear(), m: now.getMonth() });
  const [level, setLevel] = React.useState<"days" | "months" | "years">("days");
  const [sel, setSel] = React.useState<Date | null>(null);

  const decadeStart = Math.floor(view.y / 10) * 10 - 1;
  const nav = (d: number) => {
    if (level === "days") setView((v) => { const t = new Date(v.y, v.m + d, 1); return { y: t.getFullYear(), m: t.getMonth() }; });
    if (level === "months") setView((v) => ({ ...v, y: v.y + d }));
    else setView((v) => ({ ...v, y: v.y + d * 10 }));
  };

  const title = level === "days" ? `${MONTHS[view.m]} ${view.y}` : level === "months" ? `${view.y}` : `${decadeStart} – ${decadeStart + 11}`;
  const zoomOut = () => setLevel((l) => (l === "days" ? "months" : "years"));
  const isToday = (d: number) => level === "days" && d === now.getDate() && view.m === now.getMonth() && view.y === now.getFullYear();
  const isSel = (d: number) => sel !== null && level === "days" && sel.getFullYear() === view.y && sel.getMonth() === view.m && sel.getDate() === d;

  return (
    <div className="cl cl-card cl-cal">
      <div className="cl-calhead">
        <button type="button" className="cl-navbtn" aria-label="Previous" onClick={() => nav(-1)}>
          <HugeiconsIcon icon={ChevronLeftIcon} size={18} strokeWidth={1.5} />
        </button>
        <button type="button" className="cl-title" onClick={zoomOut} aria-label="Zoom out">{title}</button>
        <button type="button" className="cl-navbtn" aria-label="Next" onClick={() => nav(1)}>
          <HugeiconsIcon icon={ChevronRightIcon} size={18} strokeWidth={1.5} />
        </button>
      </div>
      {level === "days" && (
        <div className="cl-grid cl-grid7">
          {WD.map((d) => <span key={d} className="cl-wd">{WD1[WD.indexOf(d)]}</span>)}
          {monthMatrix(view.y, view.m).flat().map((d, i) => (
            <span key={i} className="cl-cellwrap">
              {d !== null && (
                <button
                  type="button"
                  className="cl-cell"
                  data-today={isToday(d)}
                  data-sel={isSel(d)}
                  onClick={() => setSel(new Date(view.y, view.m, d))}
                >
                  <span className="cl-txt">{d}</span>
                </button>
              )}
            </span>
          ))}
        </div>
      )}
      {level === "months" && (
        <div className="cl-grid cl-grid3">
          {MONTHS_S.map((mn, i) => (
            <button key={mn} type="button" className="cl-cell cl-cellbig" data-sel={i === view.m && sel !== null && sel.getFullYear() === view.y && sel.getMonth() === i}
              data-today={i === now.getMonth() && view.y === now.getFullYear()}
              onClick={() => { setView((v) => ({ ...v, m: i })); setLevel("days"); }}>
              <span className="cl-txt">{mn}</span>
            </button>
          ))}
        </div>
      )}
      {level === "years" && (
        <div className="cl-grid cl-grid3">
          {Array.from({ length: 12 }, (_, i) => decadeStart + i).map((y) => (
            <button key={y} type="button" className="cl-cell cl-cellbig" data-today={y === now.getFullYear()} data-sel={sel !== null && sel.getFullYear() === y}
              onClick={() => { setView((v) => ({ ...v, y })); setLevel("months"); }}>
              <span className="cl-txt">{y}</span>
            </button>
          ))}
        </div>
      )}
      <p className="cl-summary">
        <HugeiconsIcon icon={Calendar01Icon} size={13} strokeWidth={1.5} />{" "}
        {sel ? sel.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "No date selected"}
      </p>
    </div>
  );
}

/* v04 · SlotGridPicker — week of day columns x time rows; tap or drag-paint to pick booking slots. */
export function SlotGridPicker() {
  const HOURS = [9, 10, 11, 12, 13, 14, 15, 16];
  const monday = React.useMemo(() => {
    const t = new Date();
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 7); // next Monday
    return d;
  }, []);
  const days = React.useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return d; }), [monday]);
  const booked = (di: number, hi: number) => (di * 7 + hi * 3) % 5 === 2;
  const key = (di: number, hi: number) => `${di}-${hi}`;

  const [sel, setSel] = React.useState<Set<string>>(new Set([key(1, 1), key(1, 2)]));
  const paint = React.useRef<boolean | null>(null);

  const apply = (di: number, hi: number, on: boolean) =>
    setSel((a) => { const n = new Set(a); const k = key(di, hi); if (on) n.add(k); else n.delete(k); return n; });

  const chosen = [...sel].sort().map((k) => {
    const [di, hi] = k.split("-").map(Number);
    return { day: days[di], hour: HOURS[hi] };
  });
  const earliest = chosen[0];

  return (
    <div className="cl cl-card cl-slots">
      <div className="cl-head">
        <span className="cl-label">Book a slot</span>
        <span className="cl-num">{sel.size} selected</span>
      </div>
      <div className="cl-slotscroll">
        <div className="cl-slotgrid" style={{ gridTemplateColumns: `44px repeat(7, minmax(72px, 1fr))` }}>
          <span className="cl-slotcorner" />
          {days.map((d, i) => (
            <span key={i} className="cl-slotday"><b>{WD[i]}</b>{d.getDate()}</span>
          ))}
          {HOURS.map((hr, hi) => (
            <React.Fragment key={hr}>
              <span className="cl-slottime">{hr}:00</span>
              {days.map((_, di) => {
                const off = booked(di, hi);
                const on = sel.has(key(di, hi));
                return (
                  <button
                    key={di}
                    type="button"
                    className="cl-slot"
                    data-on={on}
                    disabled={off}
                    aria-pressed={on}
                    aria-label={`${WD[di]} ${hr}:00${off ? ", booked" : ""}`}
                    onPointerDown={(e) => {
                      if (off) return;
                      (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
                      const next = !sel.has(key(di, hi));
                      paint.current = next;
                      apply(di, hi, next);
                    }}
                    onPointerEnter={(e) => {
                      if (off || paint.current === null || (e.buttons & 1) === 0) return;
                      apply(di, hi, paint.current);
                    }}
                    onPointerUp={() => (paint.current = null)}
                  >
                    {hr}:00
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <p className="cl-summary">
        {earliest
          ? `Earliest: ${earliest.day.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })} at ${earliest.hour}:00`
          : "Tap or drag across slots to select"}
      </p>
    </div>
  );
}

/* v05 · HeatmapCalendar — a year of activity as a week-column heat grid; click a day to inspect it. */
export function HeatmapCalendar() {
  const year = new Date().getFullYear();
  const { weeks, labels } = React.useMemo(() => {
    const start = new Date(year, 0, 1);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // back to Monday
    const weeks: { date: Date; v: number }[][] = [];
    const labels: { col: number; text: string }[] = [];
    let prevMonth = -1;
    for (let w = 0; w < 53; w++) {
      const col: { date: Date; v: number }[] = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(start);
        date.setDate(date.getDate() + w * 7 + d);
        const inYear = date.getFullYear() === year;
        // deterministic pseudo-random activity, quieter on weekends
        const seed = (date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()) * 2654435761 % 1000 / 1000;
        const weekend = d >= 5;
        const v = !inYear ? -1 : seed > (weekend ? 0.9 : 0.82) ? 4 : seed > (weekend ? 0.78 : 0.64) ? 3 : seed > (weekend ? 0.62 : 0.48) ? 2 : seed > (weekend ? 0.42 : 0.3) ? 1 : 0;
        col.push({ date, v });
      }
      if (col[0].date.getMonth() !== prevMonth && col[0].date.getFullYear() === year) {
        labels.push({ col: w, text: MONTHS_S[col[0].date.getMonth()] });
        prevMonth = col[0].date.getMonth();
      }
      weeks.push(col);
    }
    return { weeks, labels };
  }, [year]);

  const [sel, setSel] = React.useState<{ date: Date; v: number } | null>(null);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="cl cl-card cl-heat">
      <div className="cl-head">
        <span className="cl-label">Activity · {year}</span>
        <span className="cl-num">{sel ? `${sel.v} on ${fmt(sel.date)}` : "Select a day"}</span>
      </div>
      <div className="cl-heatscroll">
        <div className="cl-heatwrap">
          <div className="cl-heatmonths">
            {labels.map((l) => <span key={l.col} style={{ gridColumnStart: l.col + 2 }}>{l.text}</span>)}
          </div>
          <div className="cl-heatbody">
            <span className="cl-heatwd">Mon</span>
            <span className="cl-heatwd">Wed</span>
            <span className="cl-heatwd">Fri</span>
            {weeks.map((col, w) => (
              <div className="cl-heatcol" key={w}>
                {col.map((c, d) => (
                  <button
                    key={d}
                    type="button"
                    className="cl-heatcell"
                    data-l={c.v}
                    data-sel={sel !== null && sel.date.getTime() === c.date.getTime()}
                    disabled={c.v < 0}
                    tabIndex={c.v < 0 ? -1 : 0}
                    aria-label={`${fmt(c.date)}: ${Math.max(c.v, 0)} contributions`}
                    title={`${fmt(c.date)} — ${Math.max(c.v, 0)}`}
                    onClick={() => setSel(c)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="cl-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => <span key={l} className="cl-heatcell cl-legendcell" data-l={l} />)}
        <span>More</span>
      </div>
    </div>
  );
}

export const CALENDAR_FAMILY = [
  { id: "v01", name: "RecurrencePicker", Component: RecurrencePicker },
  { id: "v02", name: "DurationPicker", Component: DurationPicker },
  { id: "v03", name: "DrilldownDatePicker", Component: DrilldownDatePicker },
  { id: "v04", name: "SlotGridPicker", Component: SlotGridPicker },
  { id: "v05", name: "HeatmapCalendar", Component: HeatmapCalendar },
] as const;
