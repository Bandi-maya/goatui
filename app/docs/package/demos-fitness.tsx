"use client";

import * as React from "react";
import {
  ActiveDaysStrip, HeartRateZoneBar, MuscleRecoveryRow, OneRepMaxRow, PersonalRecordRow, PlanDayCard, PlateLoadRow, ProgressPhotoPair, RirPicker,
  RoutineTemplateRow, WarmupCooldownSteps, WeeklyVolumeBars,
} from "@goatui/react";

const Plate = () => { const [t, setT] = React.useState(102.5); return <div className="flex w-full max-w-md flex-col gap-2"><label className="text-xs text-muted-foreground" htmlFor="pl">Target (kg)</label><input id="pl" type="number" step="2.5" value={t} onChange={(e) => setT(parseFloat(e.target.value) || 0)} className="h-10 rounded-md border border-border bg-card px-2 text-sm text-foreground" /><PlateLoadRow target={t} /></div>; };

export const FITNESS_DEMOS: Record<string, () => React.ReactElement> = {
  "plate-load-row": () => <Plate />,
  "rir-picker": () => <RirPicker defaultValue={2} />,
  "muscle-recovery-row": () => <div className="flex w-full max-w-md flex-col gap-2"><MuscleRecoveryRow muscle="Chest" hoursSince={30} onTrain={() => undefined} /><MuscleRecoveryRow muscle="Quads" hoursSince={64} onTrain={() => undefined} /><MuscleRecoveryRow muscle="Back" hoursSince={4} /></div>,
  "weekly-volume-bars": () => <WeeklyVolumeBars todayId="thu" goal={80} days={[{ id: "mon", label: "Mon", value: 18 }, { id: "tue", label: "Tue", value: 0 }, { id: "wed", label: "Wed", value: 22 }, { id: "thu", label: "Thu", value: 14 }, { id: "fri", label: "Fri", value: 0 }, { id: "sat", label: "Sat", value: 0 }, { id: "sun", label: "Sun", value: 0 }]} />,
  "personal-record-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PersonalRecordRow isNew lift="Back squat" value={140} previous={135} date="Today" /><PersonalRecordRow lift="Bench press" value={95} previous={92.5} date="12 Oct" /><PersonalRecordRow lift="Deadlift" value={180} unit="kg" date="3 Sep" /></div>,
  "one-rep-max-row": () => <OneRepMaxRow defaultWeight={100} defaultReps={5} />,
  "plan-day-card": () => <div className="flex flex-wrap gap-3"><PlanDayCard day="Mon" focus="Push" state="today" minutes={50} exercises={[{ id: "a", name: "Bench press", sets: "4 x 6" }, { id: "b", name: "Overhead press", sets: "3 x 8" }, { id: "c", name: "Triceps pushdown", sets: "3 x 12" }]} onStart={() => undefined} /><PlanDayCard day="Tue" state="rest" /><PlanDayCard day="Sun" focus="Pull" state="done" minutes={45} /></div>,
  "heart-rate-zone-bar": () => <HeartRateZoneBar minutes={[6, 12, 18, 9, 3]} bpm={152} maxHr={190} />,
  "active-days-strip": () => <ActiveDaysStrip labels={["M", "T", "W", "T", "F", "S", "S", "M", "T", "W"]} days={["missed", "workout", "workout", "rest", "workout", "workout", "rest", "workout", "workout", "today"]} />,
  "progress-photo-pair": () => <ProgressPhotoPair before={{ date: "1 Sep", caption: "82.4 kg" }} after={{ date: "3 Nov", caption: "79.2 kg" }} delta="9 weeks, minus 3.2 kg" onSwap={() => undefined} />,
  "routine-template-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RoutineTemplateRow defaultPinned name="Upper A" exercises={6} minutes={55} lastDone="3 days ago" onStart={() => undefined} onEdit={() => undefined} /><RoutineTemplateRow name="Lower B" exercises={5} minutes={50} lastDone="6 days ago" onStart={() => undefined} onEdit={() => undefined} /></div>,
  "warmup-cooldown-steps": () => <WarmupCooldownSteps defaultChecked={["a", "b"]} warmup={[{ id: "a", label: "Easy jog", seconds: 180 }, { id: "b", label: "Arm circles", seconds: 60 }, { id: "c", label: "Bodyweight squats", seconds: 90 }]} cooldown={[{ id: "d", label: "Walk", seconds: 120 }, { id: "e", label: "Hamstring stretch", seconds: 90 }]} />,
};
