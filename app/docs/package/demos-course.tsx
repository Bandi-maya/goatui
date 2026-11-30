"use client";

import * as React from "react";
import {
  CertificateEarnedTile, CohortRankRow, CompletionFunnelRow, CourseRevenueTile, DripUnlockRow, LessonListRow, ModuleRingTile, QuizResultRow,
  StarSplitBars, StudentQuestionRow, SubmissionStatusRow, WatchHeatStrip,
} from "@goatui/react";

export const COURSE_DEMOS: Record<string, () => React.ReactElement> = {
  "lesson-list-row": () => <div className="flex w-full max-w-md flex-col gap-2"><LessonListRow lesson="Welcome and course map" index={1} duration="4 min" state="done" /><LessonListRow lesson="Layout with flexbox" index={2} duration="12 min" state="current" watched={40} /><LessonListRow lesson="Practice: build a card" index={3} duration="20 min" kind="reading" state="todo" /><LessonListRow lesson="Module 1 quiz" index={4} duration="10 min" kind="quiz" state="locked" /></div>,
  "module-ring-tile": () => <div className="flex flex-wrap gap-3"><ModuleRingTile module="Module 2: Layout" done={3} total={8} minutesLeft={42} /><ModuleRingTile module="Module 1: Basics" done={6} total={6} /></div>,
  "quiz-result-row": () => <div className="flex w-full max-w-md flex-col gap-2"><QuizResultRow quiz="Module 1 quiz" score={55} attempt={2} onRetry={() => {}} /><QuizResultRow quiz="Module 2 quiz" score={90} attempt={1} onRetry={() => {}} /></div>,
  "certificate-earned-tile": () => <div className="flex flex-wrap gap-3"><CertificateEarnedTile course="Intro to Web Design" student="Maya Rao" earned earnedOn="14 Mar 2026" onDownload={() => {}} /><CertificateEarnedTile course="Advanced CSS" student="Maya Rao" earned={false} lessonsLeft={3} /></div>,
  "student-question-row": () => <div className="flex w-full max-w-lg flex-col"><StudentQuestionRow student="Tom Ellis" question="Why use flex here and not grid?" lesson="Layout with flexbox" age="2 h ago" replies={0} answered={false} /><StudentQuestionRow student="Priya Nair" question="Can I reuse the card in module 3?" lesson="Build a card" age="1 d ago" replies={3} answered /></div>,
  "drip-unlock-row": () => <div className="flex w-full max-w-md flex-col gap-2"><DripUnlockRow module="Module 3: Components" unlockOn="Mon 11 Mar" daysUntil={0} /><DripUnlockRow module="Module 4: Forms" unlockOn="Mon 18 Mar" daysUntil={1} /><DripUnlockRow module="Module 5: Launch" unlockOn="Mon 25 Mar" daysUntil={8} /></div>,
  "cohort-rank-row": () => <div className="flex w-full max-w-md flex-col gap-1"><CohortRankRow rank={1} name="Arun K" points={1540} change={1} /><CohortRankRow rank={2} name="Priya N (you)" points={1280} change={2} you /><CohortRankRow rank={3} name="Lena F" points={1210} change={-1} /><CohortRankRow rank={4} name="Sam T" points={990} /></div>,
  "submission-status-row": () => <div className="flex w-full max-w-md flex-col gap-2"><SubmissionStatusRow assignment="Landing page" status="not-submitted" due="Fri 15 Mar" /><SubmissionStatusRow assignment="Colour study" status="submitted" due="Fri 8 Mar" /><SubmissionStatusRow assignment="Type specimen" status="in-review" due="Fri 1 Mar" /><SubmissionStatusRow assignment="Wireframes" status="graded" due="Fri 23 Feb" grade="88/100" /><SubmissionStatusRow assignment="Logo draft" status="resubmit" due="Fri 16 Feb" /></div>,
  "star-split-bars": () => <StarSplitBars counts={[120, 60, 20, 8, 4]} />,
  "course-revenue-tile": () => <div className="flex flex-wrap gap-3"><CourseRevenueTile course="Intro to Web Design" revenue={5600} previous={5000} students={70} /><CourseRevenueTile course="Advanced CSS" revenue={3200} previous={4000} students={40} /></div>,
  "completion-funnel-row": () => <div className="flex w-full max-w-md flex-col gap-3"><CompletionFunnelRow stage="Enrolled" count={300} enrolled={300} /><CompletionFunnelRow stage="Finished module 1" count={200} enrolled={300} previous={300} /><CompletionFunnelRow stage="Finished module 2" count={162} enrolled={300} previous={200} /><CompletionFunnelRow stage="Finished course" count={96} enrolled={300} previous={162} /></div>,
  "watch-heat-strip": () => <WatchHeatStrip video="Layout with flexbox" segments={[92, 96, 88, 84, 78, 82, 60, 44, 40, 36, 30, 22, 18, 14]} />,
};
