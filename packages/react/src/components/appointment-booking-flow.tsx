"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ArrowLeftIcon } from "../lib/date-shared";
import { InitialsAvatar } from "../lib/select-shared";

export interface BookingDoctor {
  id: string;
  name: string;
  specialty?: string;
  nextAvailable?: string;
}

export interface BookingDaySlots {
  date: Date;
  slots: string[];
}

export interface BookingDetails {
  doctorId: string;
  dateIso: string;
  slot: string;
  reason: string;
}

export interface AppointmentBookingFlowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onComplete"> {
  title?: string;
  doctors?: BookingDoctor[];
  /** Days with slots, offered after a doctor is picked. */
  days?: BookingDaySlots[];
  onComplete?: (details: BookingDetails) => void;
  onCancel?: () => void;
  reasonLabel?: string;
  confirmLabel?: string;
}

const STEP_LABELS = ["Doctor", "Time", "Details"] as const;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Guided appointment booking flow: pick a doctor, then a slot, then a reason, and confirm. */
export const AppointmentBookingFlow = React.forwardRef<HTMLDivElement, AppointmentBookingFlowProps>(function AppointmentBookingFlow(
  { className, title = "Book an appointment", doctors = [], days = [], onComplete, onCancel, reasonLabel = "Reason for visit", confirmLabel = "Confirm appointment", ...props }, ref
) {
  const [step, setStep] = React.useState(0);
  const [doctorId, setDoctorId] = React.useState<string | null>(null);
  const [slot, setSlot] = React.useState<{ dateIso: string; slot: string } | null>(null);
  const [reason, setReason] = React.useState("");

  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div ref={ref} className={cn("w-full max-w-xl rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <ol aria-label="Booking progress" className="flex items-center gap-1.5">
          {STEP_LABELS.map((label, i) => (
            <li key={label} aria-current={i === step ? "step" : undefined} className="flex items-center gap-1.5">
              <span className={cn(
                "grid size-5 place-items-center rounded-full text-[10px] font-bold tabular-nums",
                i < step ? "bg-primary text-primary-foreground" : i === step ? "border-2 border-primary text-primary" : "border border-border text-muted-foreground"
              )}>
                {i < step ? "✓" : i + 1}
              </span>
              <span className={cn("hidden text-xs sm:inline", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>{label}</span>
              {i < STEP_LABELS.length - 1 && <span aria-hidden className="h-px w-4 bg-border" />}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4">
        {step === 0 && (
          <ul className="space-y-2">
            {doctors.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => { setDoctorId(d.id); setStep(1); }}
                  className={cn("flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors", FOCUS_RING, doctorId === d.id ? "border-primary/60 bg-primary/5" : "border-border hover:bg-muted/60")}
                >
                  <InitialsAvatar name={d.name} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">{d.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{d.specialty}{d.nextAvailable && ` · Next ${d.nextAvailable}`}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {step === 1 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {days.map((day) => (
              <div key={iso(day.date)}>
                <p className="pb-2 text-center text-xs font-semibold tabular-nums text-foreground">
                  {day.date.getDate()}/{day.date.getMonth() + 1}
                </p>
                <div className="flex flex-col gap-1.5">
                  {day.slots.length === 0 && <p className="py-2 text-center text-xs text-muted-foreground">No slots</p>}
                  {day.slots.map((s) => {
                    const on = slot?.dateIso === iso(day.date) && slot.slot === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSlot({ dateIso: iso(day.date), slot: s })}
                        className={cn("min-h-9 rounded-lg border text-sm font-medium tabular-nums transition-colors", FOCUS_RING, on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted")}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
        {step === 2 && (
          <div>
            <label htmlFor="booking-reason" className="block text-sm font-medium text-foreground">{reasonLabel}</label>
            <textarea
              id="booking-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe your symptoms or visit reason"
              className={cn("mt-1 w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
            />
            {doctorId && slot && (
              <p className="mt-2 text-xs tabular-nums text-muted-foreground">
                {doctors.find((d) => d.id === doctorId)?.name} · {slot.dateIso} {slot.slot}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
        <div>
          {step === 0 && onCancel && (
            <button type="button" onClick={onCancel} className={cn("rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>Cancel</button>
          )}
          {step > 0 && (
            <button type="button" onClick={back} className={cn("inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>
              <ArrowLeftIcon /> Back
            </button>
          )}
        </div>
        {step === 1 && (
          <button type="button" disabled={!slot} onClick={() => setStep(2)} className={cn("min-h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}>
            Continue
          </button>
        )}
        {step === 2 && (
          <button
            type="button"
            disabled={!doctorId || !slot || !reason.trim()}
            onClick={() => doctorId && slot && onComplete?.({ doctorId, dateIso: slot.dateIso, slot: slot.slot, reason: reason.trim() })}
            className={cn("min-h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </div>
  );
});
