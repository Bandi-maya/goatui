"use client";

import * as React from "react";
import {
  InstrumentCareRow, LessonAssignmentRow, PieceProgressRow, PracticeStreakStrip, PracticeTimerTile, RecitalCountdownTile, RepertoireRow,
  SightReadingScoreRow, TakeCompareRow, TeacherNoteRow, TempoChip, WeeklyScaleRow,
} from "@goatui/react";

export const PRACTICE_DEMOS: Record<string, () => React.ReactElement> = {
  "practice-timer-tile": () => { const [r, setR] = React.useState(false); const [e, setE] = React.useState(754); React.useEffect(() => { if (!r) return; const id = setInterval(() => setE((v) => v + 1), 1000); return () => clearInterval(id); }, [r]); return <div className="flex flex-wrap gap-3"><PracticeTimerTile elapsed={e} goalMinutes={30} running={r} onToggle={() => setR(!r)} /><PracticeTimerTile elapsed={1800} goalMinutes={30} running={false} /></div>; },
  "piece-progress-row": () => <PieceProgressRow piece="Clair de Lune" composer="Claude Debussy" sections={[{ label: "Bars 1 to 8", level: "solid" }, { label: "Bars 9 to 16", level: "solid" }, { label: "Bars 17 to 24", level: "learning" }, { label: "Bars 25 to 32", level: "learning" }, { label: "Coda", level: "new" }]} />,
  "tempo-chip": () => <div className="flex flex-wrap gap-3"><TempoChip defaultBpm={96} /><TempoChip defaultBpm={132} /></div>,
  "weekly-scale-row": () => <WeeklyScaleRow scale="D major, two octaves" goalBpm={92} defaultDays={[true, true, false, true, true, false, false]} />,
  "teacher-note-row": () => <TeacherNoteRow teacher="Ms Aoki" date="Tue 5 Mar" items={[{ kind: "keep", text: "Even left hand in the opening bars" }, { kind: "fix", text: "Count the rests in bar 14" }, { kind: "fix", text: "Slow the run at bar 22 to 60 bpm" }]} />,
  "recital-countdown-tile": () => <div className="flex flex-wrap gap-3"><RecitalCountdownTile event="Spring recital" when="Sat 20 Apr, 4:00 pm" daysLeft={36} ready={2} pieces={4} /><RecitalCountdownTile event="Spring recital" when="Sat 20 Apr, 4:00 pm" daysLeft={5} ready={3} pieces={4} /></div>,
  "instrument-care-row": () => <div className="flex w-full max-w-md flex-col gap-2"><InstrumentCareRow task="Change strings" instrument="Acoustic guitar" dueIn={-3} lastDone="4 months ago" /><InstrumentCareRow task="Oil the valves" instrument="Trumpet" dueIn={0} lastDone="2 weeks ago" /><InstrumentCareRow task="Tune the piano" instrument="Upright piano" dueIn={41} lastDone="5 months ago" /></div>,
  "sight-reading-score-row": () => <div className="flex w-full max-w-md flex-col gap-2"><SightReadingScoreRow exercise="Grade 3 pack, sheet 4" score={78} previous={72} /><SightReadingScoreRow exercise="Grade 3 pack, sheet 5" score={86} previous={89} /></div>,
  "practice-streak-strip": () => <PracticeStreakStrip goal={20} streak={3} days={[{ label: "M", minutes: 25 }, { label: "T", minutes: 30 }, { label: "W", minutes: 0 }, { label: "T", minutes: 15 }, { label: "F", minutes: 22 }, { label: "S", minutes: 40 }, { label: "S", minutes: 20 }]} />,
  "lesson-assignment-row": () => <div className="flex w-full max-w-md flex-col gap-2"><LessonAssignmentRow task="Bars 22 to 28, hands together at 60 bpm" setBy="Ms Aoki" due="Tue 12 Mar" target={5} defaultRuns={3} /><LessonAssignmentRow task="C minor scale, three octaves" setBy="Ms Aoki" due="Tue 12 Mar" target={3} defaultRuns={3} /></div>,
  "take-compare-row": () => <TakeCompareRow defaultValue="b" takes={[{ id: "a", label: "Take 1", when: "Mon", length: "3:42", rating: 3 }, { id: "b", label: "Take 2", when: "Wed", length: "3:35", rating: 4 }]} />,
  "repertoire-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RepertoireRow piece="Clair de Lune" composer="Debussy" level="polishing" lastPlayed="today" /><RepertoireRow piece="Gymnopedie No. 1" composer="Satie" level="ready" memorised lastPlayed="3 days ago" /><RepertoireRow piece="Rondo alla Turca" composer="Mozart" level="learning" lastPlayed="last week" /></div>,
};
