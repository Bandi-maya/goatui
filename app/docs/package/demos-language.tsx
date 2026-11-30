"use client";

import * as React from "react";
import {
  DueReviewChip, GrammarTipCard, LeagueStandingRow, LessonPathNodeRow, ListenAnswerRow, SentenceChipBuilder, SpeakPracticeTile, StreakFreezeTile,
  TranslationRevealRow, WordMasteryMeter, WordPronounceCard, XpGoalDial,
} from "@goatui/react";

export const LANGUAGE_DEMOS: Record<string, () => React.ReactElement> = {
  "word-pronounce-card": () => <div className="flex flex-wrap gap-3"><WordPronounceCard word="bonjour" kind="interjection" phonetic="/bon-ZHOOR/" meaning="Hello, good day" example="Bonjour, comment ca va ?" onPlay={() => {}} onPlaySlow={() => {}} /></div>,
  "xp-goal-dial": () => <div className="flex flex-wrap gap-3"><XpGoalDial earned={30} goal={50} minutes={12} /><XpGoalDial earned={60} goal={50} minutes={21} /></div>,
  "lesson-path-node-row": () => <div className="flex flex-col"><LessonPathNodeRow lesson="Greetings" detail="6 words, 3 min" state="done" stars={3} /><LessonPathNodeRow lesson="At the cafe" detail="8 words, 4 min" state="current" /><LessonPathNodeRow lesson="Numbers" detail="10 words, 5 min" state="locked" connector={false} /></div>,
  "sentence-chip-builder": () => <SentenceChipBuilder prompt="Translate: I drink water." words={["water", "I", "drink", "eat"]} answer={["I", "drink", "water"]} />,
  "listen-answer-row": () => { const [p, setP] = React.useState<number | null>(1); const O = ["The cat is asleep", "The dog is outside", "The bird is singing"]; return <div role="radiogroup" aria-label="What did you hear?" className="flex w-full max-w-md flex-col gap-2">{O.map((t, i) => <ListenAnswerRow key={i} letter={"ABC"[i]} text={t} picked={p === i} onClick={() => setP(i)} />)}<ListenAnswerRow letter="D" text="Checked, wrong" picked result="wrong" disabled /><ListenAnswerRow letter="E" text="The answer" result="answer" disabled /></div>; },
  "grammar-tip-card": () => <GrammarTipCard rule="Past with have" explanation="Use have or has with the past participle for things that happened at some point." examples={[{ text: "I have eaten already", gloss: "Yo ya he comido", mark: "have eaten" }, { text: "She has gone home", gloss: "Ella se ha ido a casa", mark: "has gone" }]} mistake="Do not use have with a finished time like yesterday." />,
  "streak-freeze-tile": () => <div className="flex flex-wrap gap-3"><StreakFreezeTile days={42} held={1} onUseFreeze={() => {}} /><StreakFreezeTile days={42} held={1} active /></div>,
  "word-mastery-meter": () => <div className="flex flex-col gap-2"><WordMasteryMeter word="gato" level={0} /><WordMasteryMeter word="perro" level={3} next="in 3 days" /><WordMasteryMeter word="casa" level={5} next="in 3 weeks" /></div>,
  "translation-reveal-row": () => <div className="flex flex-col gap-3"><TranslationRevealRow source="Me gusta el cafe con leche" translation="I like coffee with milk" /><TranslationRevealRow source="Donde esta la estacion?" translation="Where is the station?" defaultRevealed /></div>,
  "speak-practice-tile": () => { const [s, setS] = React.useState<"idle" | "listening" | "done">("idle"); return <div className="flex flex-wrap gap-3"><SpeakPracticeTile phrase="Buenos dias" state={s} score={72} onStart={() => setS("listening")} onStop={() => setS("done")} onRetry={() => setS("idle")} /><SpeakPracticeTile phrase="Gracias" state="done" score={94} /></div>; },
  "league-standing-row": () => <ol className="flex flex-col gap-1"><LeagueStandingRow rank={1} name="Mira" xp={920} zone="promotion" /><LeagueStandingRow rank={2} name="You" xp={810} you zone="promotion" /><LeagueStandingRow rank={3} name="Tobias" xp={640} /><LeagueStandingRow rank={4} name="Anya" xp={210} zone="demotion" /></ol>,
  "due-review-chip": () => <div className="flex flex-wrap items-center gap-3"><DueReviewChip due={12} later={5} /><DueReviewChip due={1} /><DueReviewChip due={0} /></div>,
};
