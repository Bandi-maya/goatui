"use client";

import * as React from "react";
import {
  AnswerChoiceGroup, AvatarPicker, DailyChest, FlipCardProgress, JourneyNodes, LevelCrest, ParentSummaryCard, ReadingShelf,
  SpellingTiles, StarBurst, StickerBook, TestTimerRing,
} from "@goatui/react";

const Burst = () => { const [n, setN] = React.useState(0); return <div className="flex items-center gap-4"><button type="button" className="rounded-md border border-border bg-card px-4 py-2 text-sm text-foreground" onClick={() => setN((x) => x + 1)}>Earn a star</button><StarBurst trigger={n} stars={3} /></div>; };
const Chest = () => { const [o, setO] = React.useState(false); return <DailyChest className="w-full max-w-xs" progress={1} reward="10 stars" opened={o} onOpen={() => setO(true)} />; };

export const KIDS_DEMOS: Record<string, () => React.ReactElement> = {
  "flip-card-progress": () => <FlipCardProgress cards={[{ id: "1", front: "Cat", back: "Gato" }, { id: "2", front: "Dog", back: "Perro" }, { id: "3", front: "Bird", back: "Pajaro" }, { id: "4", front: "Fish", back: "Pez" }]} />,
  "answer-choice-group": () => <AnswerChoiceGroup className="w-full max-w-sm" question="Which one is a fruit?" correctId="b" choices={[{ id: "a", label: "Carrot" }, { id: "b", label: "Apple" }, { id: "c", label: "Potato" }]} />,
  "spelling-tiles": () => <SpellingTiles className="w-full max-w-sm" word="planet" extra="xk" />,
  "star-burst": () => <Burst />,
  "level-crest": () => <div className="flex items-end gap-6"><LevelCrest size="sm" level={2} /><LevelCrest level={5} title="Explorer" progress={0.4} /><LevelCrest size="lg" level={12} title="Wizard" progress={0.75} /></div>,
  "journey-nodes": () => <JourneyNodes className="w-full max-w-sm" nodes={[{ id: "a", label: "Letters", state: "done", stars: 3 }, { id: "b", label: "Sounds", state: "done", stars: 2 }, { id: "c", label: "Words", state: "current" }, { id: "d", label: "Stories", state: "locked" }, { id: "e", label: "Poems", state: "locked" }]} />,
  "reading-shelf": () => <ReadingShelf className="w-full max-w-md" books={[{ id: "a", title: "The Little Fox", pages: 32, pagesRead: 32 }, { id: "b", title: "Moon Boats", pages: 48, pagesRead: 20 }, { id: "c", title: "Big Bear Day", pages: 24, pagesRead: 0 }, { id: "d", title: "Sea Songs", pages: 40, pagesRead: 36 }]} />,
  "test-timer-ring": () => <TestTimerRing seconds={45} warnAt={10} running={false} />,
  "parent-summary-card": () => <ParentSummaryCard className="w-full max-w-sm" child={{ name: "Mia", minutes: 95, goalMinutes: 150, lessons: 12, stars: 38, skills: ["Reading", "Counting", "Spelling"], streak: 4 }} onViewDetails={() => undefined} />,
  "avatar-picker": () => <AvatarPicker className="w-full max-w-sm" defaultValue="fox" options={[{ id: "fox", label: "Fox", symbol: "F" }, { id: "owl", label: "Owl", symbol: "O" }, { id: "cat", label: "Cat", symbol: "C" }, { id: "bear", label: "Bear", symbol: "B" }, { id: "lion", label: "Lion", symbol: "L", locked: true }, { id: "wolf", label: "Wolf", symbol: "W", locked: true }]} />,
  "sticker-book": () => <StickerBook className="w-full max-w-sm" stickers={[{ id: "1", name: "Sun", symbol: "S", owned: true }, { id: "2", name: "Moon", symbol: "M", owned: true }, { id: "3", name: "Star", symbol: "*", owned: false }, { id: "4", name: "Cloud", symbol: "C", owned: true }, { id: "5", name: "Rain", symbol: "R", owned: false }, { id: "6", name: "Tree", symbol: "T", owned: false }]} />,
  "daily-chest": () => <Chest />,
};
