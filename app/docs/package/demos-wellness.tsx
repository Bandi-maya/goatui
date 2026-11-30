"use client";

import * as React from "react";
import {
  ExerciseTile, GlassCountTracker, MacroRing, MeasurementRow, MeditationSessionCard, MoodScaleSelector, RestTimer, SetLogger,
  SleepStagesBar, StreakMonthCalendar, TargetProgressCard, WeekSummaryStrip,
} from "@goatui/react";
import type { LoggedSet } from "@goatui/react";

const Logger = () => { const [s, setS] = React.useState<readonly LoggedSet[]>([{ id: "a", weight: 60, reps: 8, done: true }, { id: "b", weight: 60, reps: 8, done: true }, { id: "c", weight: 65, reps: 6, done: false }]); return <SetLogger className="w-full max-w-sm" exercise="Back squat" previous="60 x 8" sets={s} onSetsChange={setS} />; };
const Cal = () => { const [d, setD] = React.useState([19, 20, 21, 22, 25, 26, 27, 28, 29]); return <StreakMonthCalendar className="w-full max-w-xs" year={2026} month={10} today={29} done={d} onDayToggle={(x) => setD((p) => (p.includes(x) ? p.filter((k) => k !== x) : [...p, x]))} />; };

export const WELLNESS_DEMOS: Record<string, () => React.ReactElement> = {
  "set-logger": () => <Logger />,
  "rest-timer": () => <RestTimer seconds={90} autoStart={false} />,
  "exercise-tile": () => <ExerciseTile className="w-full max-w-sm" name="Seated cable row" muscles={["Lats", "Rhomboids", "Biceps"]} equipment="Cable machine" level="Beginner" plan="3 x 10" steps={["Sit tall with knees slightly bent.", "Pull the handle to your lower ribs.", "Pause, then return slowly."]} onAdd={() => undefined} />,
  "streak-month-calendar": () => <Cal />,
  "glass-count-tracker": () => <GlassCountTracker className="w-full max-w-sm" goal={8} defaultValue={5} />,
  "sleep-stages-bar": () => <SleepStagesBar className="w-full max-w-md" start="23:10" segments={[{ stage: "awake", minutes: 8 }, { stage: "light", minutes: 40 }, { stage: "deep", minutes: 55 }, { stage: "light", minutes: 35 }, { stage: "rem", minutes: 25 }, { stage: "light", minutes: 50 }, { stage: "deep", minutes: 35 }, { stage: "rem", minutes: 40 }, { stage: "awake", minutes: 6 }, { stage: "light", minutes: 60 }, { stage: "rem", minutes: 35 }]} />,
  "macro-ring": () => <MacroRing className="w-full max-w-sm" protein={110} carbs={220} fat={60} calorieGoal={2400} />,
  "measurement-row": () => <MeasurementRow className="w-full max-w-md" label="Body weight" value={78.4} unit="kg" previous={79.2} target={75} lowerIsBetter history={[82, 81.4, 80.6, 80.1, 79.2, 78.4]} />,
  "target-progress-card": () => <TargetProgressCard className="w-full max-w-sm" title="Run 100 km this month" start={0} current={62} target={100} unit="km" deadline="by 30 Nov" daysLeft={1} onLog={() => undefined} />,
  "week-summary-strip": () => <WeekSummaryStrip className="w-full max-w-md" goalMinutes={150} days={[{ label: "M", minutes: 45, workout: true }, { label: "T", minutes: 20 }, { label: "W", minutes: 0 }, { label: "T", minutes: 50, workout: true }, { label: "F", minutes: 15 }, { label: "S", minutes: 60, workout: true }, { label: "S", minutes: 0 }]} />,
  "mood-scale-selector": () => <MoodScaleSelector className="w-full max-w-sm" defaultValue={4} tags={["Slept well", "Busy day", "Exercise", "Social"]} />,
  "meditation-session-card": () => <MeditationSessionCard className="w-full max-w-sm" title="Body scan" teacher="Mira" lengths={[5, 10, 20]} weekCount={3} />,
};
