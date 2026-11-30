"use client";

import * as React from "react";
import {
  UploadProgressList, BirthdayList, BookingList, Bookmarks, Departures,
  DayPlanner, DoseSchedule, ExamDays, FilterableList, GateCheck,
  Glossary, GradeSheet, HoldShelf, Holidays, Ingredients,
  Itinerary, Ledger, Lineup, MoonStrip, Podium,
} from "@goatui/react";

export const GALLERY_DEMOS_MEDIA_PLANNER: Record<string, () => React.ReactElement> = {
  "upload-progress-list": () => <UploadProgressList />,
  "birthday-list": () => <BirthdayList />,
  "booking-list": () => <BookingList />,
  "bookmarks": () => <Bookmarks />,
  "departures": () => <Departures />,
  "day-planner": () => <DayPlanner />,
  "dose-schedule": () => <DoseSchedule />,
  "exam-days": () => <ExamDays />,
  "filterable-list": () => <FilterableList />,
  "gate-check": () => <GateCheck />,
  "glossary": () => <Glossary />,
  "grade-sheet": () => <GradeSheet />,
  "hold-shelf": () => <HoldShelf />,
  "holidays": () => <Holidays />,
  "ingredients": () => <Ingredients />,
  "itinerary": () => <Itinerary />,
  "ledger": () => <Ledger />,
  "lineup": () => <Lineup />,
  "moon-strip": () => <MoonStrip />,
  "podium": () => <Podium />,
};
