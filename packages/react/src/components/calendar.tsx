"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { MONTHS, WEEKDAYS_SHORT, startOfDay, monthMatrix } from "../lib/calendar-grid";

const YEAR_PAGE_SIZE = 12;

// Shared spring physics for the calendar's motion language (Kowalski: springs over linear easings).
const VIEW_SPRING = { type: "spring", stiffness: 380, damping: 34, mass: 0.9 } as const;
const CELL_SPRING = { type: "spring", stiffness: 520, damping: 28, mass: 0.7 } as const;
const LABEL_SPRING = { type: "spring", stiffness: 500, damping: 32 } as const;

type ViewMode = "days" | "months" | "years";

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
}

/** Full date picker: day grid with month and year drill-down views, keyboard navigation and spring transitions. */
const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  ({ className, value, defaultValue, onChange, minDate, maxDate, disabledDates = [], ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = React.useMemo(() => startOfDay(new Date()), []);

    const [internal, setInternal] = React.useState<Date | null>(defaultValue ?? null);
    const selected = value !== undefined ? value : internal;

    const [currentMonth, setCurrentMonth] = React.useState((selected || today).getMonth());
    const [currentYear, setCurrentYear] = React.useState((selected || today).getFullYear());
    const [viewMode, setViewMode] = React.useState<ViewMode>("days");
    // Direction of travel for the sliding day grid: 1 = forward, -1 = back, 0 = crossfade/scale.
    const [direction, setDirection] = React.useState(0);
    const [yearPageStart, setYearPageStart] = React.useState(
      () => Math.floor((selected || today).getFullYear() / YEAR_PAGE_SIZE) * YEAR_PAGE_SIZE
    );

    const daysGridRef = React.useRef<HTMLDivElement>(null);
    const monthsGridRef = React.useRef<HTMLDivElement>(null);
    const yearsGridRef = React.useRef<HTMLDivElement>(null);

    const viewTransition = reduceMotion ? { duration: 0.15, ease: "easeOut" as const } : VIEW_SPRING;
    const cellTransition = reduceMotion ? { duration: 0.1 } : CELL_SPRING;
    const labelTransition = reduceMotion ? { duration: 0.12 } : LABEL_SPRING;
    const stagger = reduceMotion ? 0 : 0.018;

    React.useEffect(() => {
      if (value) {
        setCurrentMonth(value.getMonth());
        setCurrentYear(value.getFullYear());
      }
    }, [value]);

    const yearPage = React.useMemo(
      () => Array.from({ length: YEAR_PAGE_SIZE }, (_, i) => yearPageStart + i),
      [yearPageStart]
    );

    const matrixData = React.useMemo(() => {
      const cells = monthMatrix(currentYear, currentMonth);
      // Pad to a stable 42 cells so the grid never jumps height between months.
      if (cells.length < 42) {
        const last = cells[cells.length - 1].date;
        for (let i = cells.length; i < 42; i++) {
          cells.push({ date: startOfDay(new Date(last.getFullYear(), last.getMonth(), last.getDate() + (i - cells.length + 1))), inMonth: false });
        }
      }
      return cells;
    }, [currentYear, currentMonth]);

    const previousMonth = () => {
      setDirection(-1);
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear((prev) => prev - 1);
      } else {
        setCurrentMonth((prev) => prev - 1);
      }
    };

    const nextMonth = () => {
      setDirection(1);
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear((prev) => prev + 1);
      } else {
        setCurrentMonth((prev) => prev + 1);
      }
    };

    const handlePrev = () => {
      if (viewMode === "days") previousMonth();
      else if (viewMode === "months") setCurrentYear((p) => p - 1);
      else setYearPageStart((p) => p - YEAR_PAGE_SIZE);
    };

    const handleNext = () => {
      if (viewMode === "days") nextMonth();
      else if (viewMode === "months") setCurrentYear((p) => p + 1);
      else setYearPageStart((p) => p + YEAR_PAGE_SIZE);
    };

    const toggleMonths = () => {
      setDirection(0);
      setViewMode((v) => (v === "months" ? "days" : "months"));
    };

    const toggleYears = () => {
      setDirection(0);
      setYearPageStart(Math.floor(currentYear / YEAR_PAGE_SIZE) * YEAR_PAGE_SIZE);
      setViewMode((v) => (v === "years" ? "days" : "years"));
    };

    const selectMonth = (index: number) => {
      setDirection(0);
      setCurrentMonth(index);
      setViewMode("days");
    };

    const selectYear = (year: number) => {
      setDirection(0);
      setCurrentYear(year);
      // Drill down: after picking a year, land on the month picker.
      setViewMode("months");
    };

    const isSameDate = (dateA: Date | null, dateB: Date | null) => {
      if (!dateA || !dateB) return false;
      return (
        dateA.getDate() === dateB.getDate() &&
        dateA.getMonth() === dateB.getMonth() &&
        dateA.getFullYear() === dateB.getFullYear()
      );
    };

    const isDisabled = (date: Date) => {
      const checkDate = startOfDay(date);
      if (minDate && checkDate < startOfDay(minDate)) return true;
      if (maxDate && checkDate > startOfDay(maxDate)) return true;
      return disabledDates.some((d) => isSameDate(d, checkDate));
    };

    const handleSelect = (date: Date) => {
      if (isDisabled(date)) return;
      if (value === undefined) setInternal(date);
      onChange?.(date);
    };

    const goToToday = () => {
      setDirection(0);
      setCurrentMonth(today.getMonth());
      setCurrentYear(today.getFullYear());
      setViewMode("days");
      handleSelect(today);
    };

    // Roving-focus keyboard navigation shared by the day, month and year grids.
    const focusCell = (gridRef: React.RefObject<HTMLDivElement | null>, index: number) => {
      const cells = gridRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
      cells?.[index]?.focus();
    };

    const handleGridKeyDown = (
      e: React.KeyboardEvent,
      index: number,
      count: number,
      cols: number,
      gridRef: React.RefObject<HTMLDivElement | null>
    ) => {
      let next = index;
      switch (e.key) {
        case "ArrowLeft": next = index - 1; break;
        case "ArrowRight": next = index + 1; break;
        case "ArrowUp": next = index - cols; break;
        case "ArrowDown": next = index + cols; break;
        case "Home": next = 0; break;
        case "End": next = count - 1; break;
        case "Escape":
          e.preventDefault();
          setDirection(0);
          setViewMode("days");
          return;
        default:
          return;
      }
      e.preventDefault();
      if (next < 0) next = 0;
      if (next >= count) next = count - 1;
      focusCell(gridRef, next);
    };

    // Move focus into a picker grid when it opens. With AnimatePresence mode="wait" the
    // grid only mounts after the previous view's exit animation finishes, so poll briefly.
    React.useEffect(() => {
      if (viewMode === "days") return;
      let cancelled = false;
      let timer: ReturnType<typeof setTimeout>;
      const tryFocus = (attempt: number) => {
        if (cancelled) return;
        const gridRef = viewMode === "months" ? monthsGridRef : yearsGridRef;
        const idx =
          viewMode === "months"
            ? currentMonth
            : Math.min(Math.max(currentYear - yearPageStart, 0), YEAR_PAGE_SIZE - 1);
        if (gridRef.current) {
          focusCell(gridRef, idx);
          return;
        }
        if (attempt < 30) timer = setTimeout(() => tryFocus(attempt + 1), 50);
      };
      timer = setTimeout(() => tryFocus(0), reduceMotion ? 30 : 120);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [viewMode]);

    const dayVariants = {
      enter: (dir: number) =>
        dir === 0 ? { opacity: 0, scale: 0.96 } : { opacity: 0, x: dir * 56 },
      center: { opacity: 1, x: 0, scale: 1 },
      exit: (dir: number) =>
        dir === 0 ? { opacity: 0, scale: 0.96 } : { opacity: 0, x: dir * -56 },
    };
    const panelVariants = {
      enter: { opacity: 0, scale: 0.94, y: 12 },
      center: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.97, y: -8, transition: { duration: reduceMotion ? 0.08 : 0.14 } },
    };
    const gridVariants = {
      enter: {},
      center: { transition: { staggerChildren: stagger } },
      exit: {},
    };
    const cellVariants = {
      enter: { opacity: 0, scale: 0.72, y: 10 },
      center: { opacity: 1, scale: 1, y: 0, transition: cellTransition },
      exit: { opacity: 0, transition: { duration: 0.08 } },
    };
    const labelVariants = {
      enter: { opacity: 0, y: 8 },
      center: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8, transition: { duration: reduceMotion ? 0.06 : 0.1 } },
    };

    const prevLabel =
      viewMode === "days" ? "Previous month" : viewMode === "months" ? "Previous year" : "Previous 12 years";
    const nextLabel =
      viewMode === "days" ? "Next month" : viewMode === "months" ? "Next year" : "Next 12 years";

    const navBtn = cn(
      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground",
      "outline-none transition-colors duration-200 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring sm:h-9 sm:w-9"
    );
    const headerBtn =
      "whitespace-nowrap rounded-md px-1 py-1.5 font-serif text-sm font-normal text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring active:scale-95 sm:px-3 sm:text-xl";

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-4 text-foreground transition-all duration-300 sm:p-6 md:max-w-md",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {/* Header controls */}
        <div className="mb-5 flex items-center justify-between border-b-2 border-foreground pb-3">
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            onClick={handlePrev}
            aria-label={prevLabel}
            className={navBtn}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </motion.button>

          <div className="flex min-w-0 items-center justify-center gap-0.5 sm:gap-1" style={{ minHeight: 32 }}>
            <AnimatePresence mode="wait" initial={false}>
              {viewMode === "days" && (
                <motion.div
                  key="labels-days"
                  variants={labelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={labelTransition}
                  className="flex items-center gap-1"
                >
                  <button
                    type="button"
                    onClick={toggleMonths}
                    aria-expanded={false}
                    aria-haspopup="grid"
                    aria-label={`Choose month, currently ${MONTHS[currentMonth]}`}
                    className={headerBtn}
                  >
                    <span className="hidden sm:inline">{MONTHS[currentMonth]}</span>
                    <span className="sm:hidden">{MONTHS[currentMonth].substring(0, 3)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleYears}
                    aria-expanded={false}
                    aria-haspopup="grid"
                    aria-label={`Choose year, currently ${currentYear}`}
                    className={headerBtn}
                  >
                    {currentYear}
                  </button>
                </motion.div>
              )}

              {viewMode === "months" && (
                <motion.button
                  key="labels-months"
                  type="button"
                  variants={labelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={labelTransition}
                  onClick={toggleYears}
                  aria-label={`Choose year, currently ${currentYear}`}
                  className={headerBtn}
                >
                  {currentYear}
                </motion.button>
              )}

              {viewMode === "years" && (
                <motion.button
                  key="labels-years"
                  type="button"
                  variants={labelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={labelTransition}
                  onClick={() => { setDirection(0); setViewMode("days"); }}
                  aria-label={`Showing years ${yearPageStart} to ${yearPageStart + YEAR_PAGE_SIZE - 1}, back to calendar`}
                  className={cn(headerBtn, "tabular-nums")}
                >
                  {yearPageStart} – {yearPageStart + YEAR_PAGE_SIZE - 1}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            onClick={handleNext}
            aria-label={nextLabel}
            className={navBtn}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Animated view area */}
        <div className="relative min-h-[236px] overflow-hidden sm:min-h-[322px]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            {viewMode === "days" && (
              <motion.div
                key={`days-${currentYear}-${currentMonth}`}
                custom={direction}
                variants={dayVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={viewTransition}
              >
                <div className="mb-2 grid grid-cols-7 gap-1">
                  {WEEKDAYS_SHORT.map((day) => (
                    <div
                      key={day}
                      className="flex h-7 items-center justify-center text-[9px] font-semibold uppercase tracking-[0.06em] text-muted-foreground sm:h-10 sm:text-xs sm:tracking-[0.14em]"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                <div
                  ref={daysGridRef}
                  role="grid"
                  aria-label={`${MONTHS[currentMonth]} ${currentYear}`}
                  className="grid grid-cols-7 justify-items-center gap-x-0.5 gap-y-1 sm:gap-1.5"
                  onKeyDown={(e) => {
                    const idx = Number((e.target as HTMLElement).getAttribute("data-cell-index"));
                    if (!Number.isNaN(idx)) handleGridKeyDown(e, idx, matrixData.length, 7, daysGridRef);
                  }}
                >
                  {matrixData.map(({ date, inMonth }, index) => {
                    const disabled = isDisabled(date);
                    const isSelected = isSameDate(selected, date);
                    const isToday = isSameDate(today, date);

                    return (
                      <div key={index} className="flex aspect-square max-h-[40px] w-full max-w-[40px] items-center justify-center">
                        <motion.button
                          type="button"
                          data-cell-index={index}
                          disabled={disabled}
                          onClick={() => handleSelect(date)}
                          initial={false}
                          animate={{ scale: 1 }}
                          whileHover={!isSelected && !disabled && !reduceMotion ? { scale: 1.08 } : undefined}
                          whileTap={!disabled && !reduceMotion ? { scale: 0.88 } : undefined}
                          transition={cellTransition}
                          aria-label={date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                          aria-pressed={isSelected}
                          className={cn(
                            "relative flex h-full w-full origin-center items-center justify-center rounded-full font-serif text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base",
                            isSelected
                              ? "bg-foreground text-background"
                              : !inMonth
                                ? "text-muted-foreground/60 hover:bg-muted"
                                : "text-foreground hover:bg-muted",
                            !isSelected && isToday && "underline decoration-primary decoration-2 underline-offset-4",
                            disabled && "cursor-not-allowed opacity-30 hover:bg-transparent"
                          )}
                        >
                          {date.getDate()}
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {viewMode === "months" && (
              <motion.div
                key="months"
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={viewTransition}
              >
                <motion.div
                  ref={monthsGridRef}
                  role="grid"
                  aria-label={`Choose month in ${currentYear}`}
                  variants={gridVariants}
                  className="grid grid-cols-3 gap-3 py-2"
                  onKeyDown={(e) => {
                    const idx = Number((e.target as HTMLElement).getAttribute("data-cell-index"));
                    if (!Number.isNaN(idx)) handleGridKeyDown(e, idx, MONTHS.length, 3, monthsGridRef);
                  }}
                >
                  {MONTHS.map((month, index) => {
                    const isSel = index === currentMonth;
                    const isThisMonth = index === today.getMonth() && currentYear === today.getFullYear();
                    return (
                      <motion.button
                        key={month}
                        type="button"
                        data-cell-index={index}
                        variants={cellVariants}
                        whileHover={!isSel && !reduceMotion ? { scale: 1.05 } : undefined}
                        whileTap={!reduceMotion ? { scale: 0.94 } : undefined}
                        tabIndex={isSel ? 0 : -1}
                        onClick={() => selectMonth(index)}
                        aria-label={month}
                        aria-pressed={isSel}
                        className={cn(
                          "min-w-0 rounded-md border py-3 font-serif text-base outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isSel
                            ? "border-transparent bg-foreground text-background"
                            : "border-transparent text-foreground hover:border-border hover:bg-muted",
                          isThisMonth && !isSel && "border-primary"
                        )}
                      >
                        {month.substring(0, 3)}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {viewMode === "years" && (
              <motion.div
                key="years"
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={viewTransition}
              >
                <motion.div
                  ref={yearsGridRef}
                  role="grid"
                  aria-label={`Choose year, ${yearPageStart} to ${yearPageStart + YEAR_PAGE_SIZE - 1}`}
                  variants={gridVariants}
                  className="grid grid-cols-3 gap-x-2 gap-y-3 py-2 sm:gap-x-4"
                  onKeyDown={(e) => {
                    const idx = Number((e.target as HTMLElement).getAttribute("data-cell-index"));
                    if (!Number.isNaN(idx)) handleGridKeyDown(e, idx, yearPage.length, 3, yearsGridRef);
                  }}
                >
                  {yearPage.map((year, index) => {
                    const isSel = year === currentYear;
                    const isThisYear = year === today.getFullYear();
                    return (
                      <motion.button
                        key={year}
                        type="button"
                        data-cell-index={index}
                        variants={cellVariants}
                        whileHover={!isSel && !reduceMotion ? { scale: 1.05 } : undefined}
                        whileTap={!reduceMotion ? { scale: 0.94 } : undefined}
                        tabIndex={isSel || (!yearPage.includes(currentYear) && index === 0) ? 0 : -1}
                        onClick={() => selectYear(year)}
                        aria-label={`${year}`}
                        aria-pressed={isSel}
                        className={cn(
                          "min-w-0 rounded-md border px-1.5 py-2.5 text-center font-serif text-base tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4",
                          isSel
                            ? "border-transparent bg-foreground text-background"
                            : "border-border bg-card text-foreground hover:bg-muted",
                          isThisYear && !isSel && "border-primary"
                        )}
                      >
                        {year}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-baseline justify-between gap-2 border-t-2 border-foreground pt-3">
          <button
            type="button"
            onClick={goToToday}
            className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.06em] text-muted-foreground underline decoration-border underline-offset-4 outline-none transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-ring sm:text-xs sm:tracking-[0.14em]"
          >
            Today
          </button>

          {selected && (
            <div aria-live="polite" className="min-w-0 whitespace-nowrap font-serif text-sm italic text-foreground sm:text-base">
              {selected.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Calendar.displayName = "Calendar";

export { Calendar };
