"use client";

import * as React from "react";
import {
  CravingLogRow, DailyIntentionCard, GoodThingsEntry, HabitChainRow, HabitStackChecklist, JournalPromptCard, MilestoneBadgeRow, MoodWeekStrip, MoodWordPicker,
  ReflectionRatingSlider, TriggerChipGroup, UrgeSurfTimer,
} from "@goatui/react";

const Chain = () => { const [d, setD] = React.useState([true, true, false, true, true, true, true, false, true, true, true, true, true, false]); return <div className="flex w-full max-w-md flex-col gap-3"><HabitChainRow habit="Read 20 pages" days={d} best={12} onMarkToday={() => setD([...d.slice(0, -1), true])} /><HabitChainRow habit="Stretch" days={[true, true, true, true, true, true, true, true, true, true, true, true, true, true]} best={14} /></div>; };

export const JOURNAL_DEMOS: Record<string, () => React.ReactElement> = {
  "habit-chain-row": () => <Chain />,
  "mood-word-picker": () => <MoodWordPicker defaultValue={4} />,
  "journal-prompt-card": () => <JournalPromptCard prompts={["What gave you energy today?", "What would you tell a friend about today?"]} defaultValue="A slow morning, then a good walk." />,
  "good-things-entry": () => <GoodThingsEntry defaultValues={["Coffee in the sun", "Call with Asha"]} />,
  "mood-week-strip": () => <MoodWeekStrip previousAverage={3.1} days={[{ label: "Mon", mood: 3 }, { label: "Tue", mood: 4 }, { label: "Wed", mood: 2 }, { label: "Thu" }, { label: "Fri", mood: 4 }, { label: "Sat", mood: 5 }, { label: "Sun", mood: 4 }]} />,
  "habit-stack-checklist": () => <HabitStackChecklist cue="After I pour my coffee" habits={[{ id: "a", label: "Drink a glass of water", done: true }, { id: "b", label: "Two minutes of stretching" }, { id: "c", label: "Write today's intention" }]} />,
  "craving-log-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><CravingLogRow craving="Sweets" time="21:40" intensity={7} outcome="resisted" note="Went for a walk." onRemove={() => undefined} /><CravingLogRow craving="Scrolling" time="23:05" intensity={5} outcome="gave-in" /><CravingLogRow craving="Cigarette" time="08:10" intensity={9} outcome="riding" /></ul>,
  "reflection-rating-slider": () => <ReflectionRatingSlider label="How much did today feel like yours?" defaultValue={6} />,
  "trigger-chip-group": () => <TriggerChipGroup defaultSelected={["stress"]} triggers={[{ id: "stress", label: "Stress", count: 5 }, { id: "tired", label: "Tired", count: 3 }, { id: "bored", label: "Bored", count: 2 }, { id: "social", label: "Social" }, { id: "alone", label: "Alone", count: 1 }]} />,
  "daily-intention-card": () => <div className="flex w-full max-w-md flex-col gap-3"><DailyIntentionCard date="Monday" defaultIntention="walk before lunch" /><DailyIntentionCard date="Tuesday" /></div>,
  "urge-surf-timer": () => <UrgeSurfTimer seconds={600} />,
  "milestone-badge-row": () => <div className="flex w-full max-w-md flex-col gap-3"><MilestoneBadgeRow days={10} /><MilestoneBadgeRow days={120} /></div>,
};
