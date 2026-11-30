"use client";

import * as React from "react";
import {
  PlaySignInRow, PlayCollectRow, PlayNapRow, PlayMealRow, PlayNappyRow, PlayRoomRow, PlayReportRow, PlayLateRow, PlayStampRow, PlayAgeRow, PlayMoveUpRow, PlayDoseRow,
} from "@goatui/react";

export const PLAY_DEMOS: Record<string, () => React.ReactElement> = {
  "play-sign-in-row": () => <PlaySignInRow child="Mia Okafor" state="in" inAt="08:15" onSignOut={() => {}} />,
  "play-collect-row": () => <PlayCollectRow defaultSelected="a" people={[{ id: "a", name: "Grace Okafor", relation: "Mother", named: true }, { id: "b", name: "Tobi Okafor", relation: "Grandparent", named: true }, { id: "c", name: "Sam Reyes", relation: "Family friend", named: false }]} />,
  "play-nap-row": () => <PlayNapRow dayStart={7} dayEnd={18} naps={[{ id: "a", start: 9.5, end: 10.25 }, { id: "b", start: 12.5, end: 13.833 }]} />,
  "play-meal-row": () => <PlayMealRow meals={[{ id: "a", label: "Breakfast", amount: "all", note: "Porridge and fruit" }, { id: "b", label: "Lunch", amount: "some", note: "Pasta and peas" }, { id: "c", label: "Snack", amount: "later" }]} />,
  "play-nappy-row": () => <PlayNappyRow changes={[{ id: "a", time: "08:40", kind: "wet" }, { id: "b", time: "10:15", kind: "dirty" }, { id: "c", time: "12:05", kind: "dry" }, { id: "d", time: "14:30", kind: "potty" }]} />,
  "play-room-row": () => <PlayRoomRow room="Ducklings" kids={6} staff={2} limit={4} />,
  "play-report-row": () => <PlayReportRow parts={[{ id: "a", part: "Morning", mood: "happy", note: "Painted at the easel" }, { id: "b", part: "Midday", mood: "tired" }, { id: "c", part: "Afternoon", mood: "okay", note: "Played in the sand tray" }]} />,
  "play-late-row": () => <PlayLateRow closesAt="18:00" collectedAt="18:12" minutesLate={12} blockMinutes={15} feePerBlock={10} />,
  "play-stamp-row": () => <PlayStampRow total={10} stamped={6} reward="a free session" />,
  "play-age-row": () => <PlayAgeRow defaultSelected="a" zones={[{ id: "a", name: "Toddler zone", ages: "0 to 2", maxHeight: 95, open: true }, { id: "b", name: "Junior zone", ages: "3 to 5", maxHeight: 120, open: true }, { id: "c", name: "Climbing zone", ages: "6 to 11", maxHeight: 150, open: false }]} />,
  "play-move-up-row": () => <PlayMoveUpRow from="Ducklings" to="Owls" date="4 Nov" daysLeft={12} visitsDone={2} visitsTotal={3} />,
  "play-dose-row": () => <PlayDoseRow doses={[{ id: "a", time: "12:00", name: "Antibiotic syrup", given: true, givenBy: "Ife" }, { id: "b", time: "15:30", name: "Antibiotic syrup", given: false }]} />,
};
