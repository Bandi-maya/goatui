"use client";

import * as React from "react";
import {
  AmbientMixerRow, BellIntervalRow, BodyScanSteps, BreathingGuide, GratitudeEntryCard, MindfulMinutesBar, MoodGridPicker, SleepDebtMeter,
  SleepHypnogram, SleepScoreTile, SmartAlarmWindow, WindDownSteps,
} from "@goatui/react";

export const SLEEP_DEMOS: Record<string, () => React.ReactElement> = {
  "breathing-guide": () => <BreathingGuide />,
  "sleep-hypnogram": () => <SleepHypnogram startTime="23:10" spans={[{ stage: "awake", start: 0, end: 6 }, { stage: "light", start: 6, end: 50 }, { stage: "deep", start: 50, end: 110 }, { stage: "light", start: 110, end: 150 }, { stage: "rem", start: 150, end: 185 }, { stage: "light", start: 185, end: 230 }, { stage: "deep", start: 230, end: 270 }, { stage: "rem", start: 270, end: 330 }, { stage: "awake", start: 330, end: 336 }, { stage: "light", start: 336, end: 400 }, { stage: "rem", start: 400, end: 450 }]} />,
  "wind-down-steps": () => <WindDownSteps bedtime="23:00" defaultChecked={["a"]} steps={[{ id: "a", label: "Put the phone on charge", minutesBefore: 60 }, { id: "b", label: "Dim the lights", minutesBefore: 45 }, { id: "c", label: "Warm shower", minutesBefore: 30 }, { id: "d", label: "Read a few pages", minutesBefore: 20 }, { id: "e", label: "Lights out", minutesBefore: 0 }]} />,
  "mood-grid-picker": () => <MoodGridPicker defaultValue={{ energy: 0, calm: 2 }} />,
  "bell-interval-row": () => <BellIntervalRow onPreview={() => undefined} />,
  "ambient-mixer-row": () => <div className="flex w-full max-w-md flex-col gap-2"><AmbientMixerRow label="Rain" defaultVolume={65} /><AmbientMixerRow label="Forest" defaultVolume={30} /><AmbientMixerRow label="Fireplace" defaultVolume={50} defaultMuted /></div>,
  "sleep-score-tile": () => <SleepScoreTile score={78} previous={70} factors={[{ id: "d", label: "Duration", value: 90 }, { id: "c", label: "Deep sleep", value: 72 }, { id: "r", label: "Restfulness", value: 64 }]} />,
  "smart-alarm-window": () => <SmartAlarmWindow />,
  "gratitude-entry-card": () => <GratitudeEntryCard dateLabel="Tuesday 3 November" defaultValues={["A quiet morning walk"]} onSave={() => undefined} />,
  "mindful-minutes-bar": () => <MindfulMinutesBar goal={10} days={[{ id: "a", label: "Mon", minutes: 4 }, { id: "b", label: "Tue", minutes: 12 }, { id: "c", label: "Wed", minutes: 10 }, { id: "d", label: "Thu", minutes: 15 }, { id: "e", label: "Fri", minutes: 11 }, { id: "f", label: "Sat", minutes: 20 }, { id: "g", label: "Sun", minutes: 8 }]} />,
  "body-scan-steps": () => <BodyScanSteps defaultIndex={3} />,
  "sleep-debt-meter": () => <SleepDebtMeter nights={[{ id: "a", label: "Mon", hours: 6.2 }, { id: "b", label: "Tue", hours: 7.5 }, { id: "c", label: "Wed", hours: 5.8 }, { id: "d", label: "Thu", hours: 8.4 }, { id: "e", label: "Fri", hours: 6.9 }]} />,
};
