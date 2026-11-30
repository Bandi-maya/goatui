"use client";

import * as React from "react";
import {
  CertificateCard, CourseSyllabusCard, ExerciseChecklist, FillBlankSentence, FlashcardDeck, GlossaryPopover, GradeSummaryCard,
  LessonPathMap, MatchPairsGame, ModuleOutline, QuizQuestionCardWorker as QuizQuestionCard, ReadingProgressBarWorker as ReadingProgressBar, ScoreResultCard, StudyWeekRow, TimedQuizBar,
} from "@goatui/react";

export const EDU_DEMOS: Record<string, () => React.ReactElement> = {
  "quiz-question-card": () => <QuizQuestionCard className="w-full max-w-md" progressLabel="Question 3 of 10" question="Which planet has the shortest year?" choices={[{ id: "a", label: "Venus" }, { id: "b", label: "Mercury" }, { id: "c", label: "Mars" }, { id: "d", label: "Earth" }]} answerId="b" explanation="Mercury orbits the Sun in about 88 days." />,
  "flashcard-deck": () => <FlashcardDeck className="w-full max-w-sm" cards={[{ id: "1", front: "Photosynthesis", back: "Plants turn light, water and CO2 into sugar and oxygen." }, { id: "2", front: "Mitochondria", back: "The part of a cell that makes energy." }, { id: "3", front: "Osmosis", back: "Water moving across a membrane toward more solute." }]} />,
  "lesson-path-map": () => <LessonPathMap className="w-full max-w-sm" lessons={[{ id: "1", title: "Variables", state: "done", meta: "5 min" }, { id: "2", title: "Equations", state: "done", meta: "8 min" }, { id: "3", title: "Inequalities", state: "current", meta: "10 min" }, { id: "4", title: "Functions", state: "open", meta: "12 min" }, { id: "5", title: "Unit test", state: "locked" }]} />,
  "course-syllabus-card": () => <CourseSyllabusCard className="w-full max-w-md" title="Algebra Foundations" instructor="Ms Rao" level="Beginner" modules={[{ id: "1", title: "Numbers and variables", lessons: 6, minutes: 70 }, { id: "2", title: "Equations", lessons: 8, minutes: 110 }, { id: "3", title: "Functions", lessons: 7, minutes: 95 }]} />,
  "certificate-card": () => <CertificateCard className="w-full max-w-md" aria-label="Certificate of completion" recipient="Asha Menon" course="Algebra Foundations" issued="29 November 2026" credentialId="GU-4821-77" onDownload={() => undefined} />,
  "reading-progress-bar": () => <div className="w-full max-w-md rounded-md border border-border bg-card p-4"><ReadingProgressBar progress={0.42} words={1800} /><p className="mt-3 text-sm text-muted-foreground">Fixed at 42 percent here. Without progress it follows page scroll.</p></div>,
  "exercise-checklist": () => <ExerciseChecklist className="w-full max-w-md" defaultDone={["a"]} exercises={[{ id: "a", title: "Solve 10 linear equations", minutes: 15 }, { id: "b", title: "Graph y = 2x + 1", minutes: 10, hint: "Plot the intercept first, then use the slope." }, { id: "c", title: "Word problems set 3", minutes: 25 }]} />,
  "grade-summary-card": () => <GradeSummaryCard className="w-full max-w-md" passMark={50} grades={[{ id: "1", subject: "Mathematics", score: 88, weight: 2 }, { id: "2", subject: "Physics", score: 74 }, { id: "3", subject: "History", score: 46 }, { id: "4", subject: "English", score: 91 }]} />,
  "study-week-row": () => <StudyWeekRow className="w-full max-w-md" goalMinutes={30} todayIndex={3} days={[{ label: "Mon", minutes: 40 }, { label: "Tue", minutes: 35 }, { label: "Wed", minutes: 0 }, { label: "Thu", minutes: 20 }, { label: "Fri", minutes: 0 }, { label: "Sat", minutes: 0 }, { label: "Sun", minutes: 0 }]} />,
  "glossary-popover": () => <p className="max-w-md text-sm leading-7 text-foreground">A <GlossaryPopover term="vector" definition="A quantity with both size and direction." example="Velocity is a vector, speed is not." /> can be drawn as an arrow, and a <GlossaryPopover term="scalar" definition="A quantity with size only." /> cannot.</p>,
  "match-pairs-game": () => <MatchPairsGame className="w-full max-w-md" pairs={[{ id: "1", left: "H2O", right: "Water" }, { id: "2", left: "NaCl", right: "Table salt" }, { id: "3", left: "CO2", right: "Carbon dioxide" }]} />,
  "fill-blank-sentence": () => <FillBlankSentence className="w-full max-w-md" template="Plants take in {{carbon dioxide}} and release {{oxygen}}." />,
  "score-result-card": () => <ScoreResultCard className="w-full max-w-sm" correct={8} total={10} seconds={95} onRetry={() => undefined} onReview={() => undefined} />,
  "module-outline": () => <ModuleOutline className="w-full max-w-sm" currentId="l3" done={["l1", "l2"]} modules={[{ id: "m1", title: "1. Basics", lessons: [{ id: "l1", title: "What is algebra", minutes: 6 }, { id: "l2", title: "Variables", minutes: 8 }, { id: "l3", title: "Expressions", minutes: 10 }] }, { id: "m2", title: "2. Equations", lessons: [{ id: "l4", title: "One step", minutes: 9 }, { id: "l5", title: "Two step", minutes: 12 }] }]} />,
  "timed-quiz-bar": () => <TimedQuizBar className="w-full max-w-md" seconds={30} />,
};
