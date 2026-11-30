"use client";

import * as React from "react";
import {
  TaskList, ChoreRota, HabitStrip, PackList, ReadingList, MealPlan, GiftList, AisleList,
  ExpiryList, DueList, DeadlineList, WaitQueue, SplitBill, TripBudget, StampCard, TallyList,
  VoteTally, RsvpList, Shortlist, Roster,
} from "@goatui/react";

export const GALLERY_DEMOS_TRACKER_LISTS: Record<string, () => React.ReactElement> = {
  "task-list": () => <TaskList />,
  "chore-rota": () => <ChoreRota />,
  "habit-strip": () => <HabitStrip />,
  "pack-list": () => <PackList />,
  "reading-list": () => <ReadingList />,
  "meal-plan": () => <MealPlan />,
  "gift-list": () => <GiftList />,
  "aisle-list": () => <AisleList />,
  "expiry-list": () => <ExpiryList />,
  "due-list": () => <DueList />,
  "deadline-list": () => <DeadlineList />,
  "wait-queue": () => <WaitQueue />,
  "split-bill": () => <SplitBill />,
  "trip-budget": () => <TripBudget />,
  "stamp-card": () => <StampCard />,
  "tally-list": () => <TallyList />,
  "vote-tally": () => <VoteTally />,
  "rsvp-list": () => <RsvpList />,
  "shortlist": () => <Shortlist />,
  "roster": () => <Roster />,
};
