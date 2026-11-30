"use client";

import * as React from "react";
import {
  ArrowDrawRow, ArrowSetRow, ArrowDistanceRow, ArrowLaneRow, ArrowRoundRow, ArrowSafetyRow, ArrowQuiverRow, ArrowCourseRow, ArrowGuardRow, ArrowFlagRow, ArrowOfficerRow, ArrowClubRow,
} from "@goatui/react";

export const ARROW_DEMOS: Record<string, () => React.ReactElement> = {
  "arrow-draw-row": () => <ArrowDrawRow weights={[16, 20, 24, 28]} defaultSelected={24} />,
  "arrow-set-row": () => <ArrowSetRow defaultSelected="a" sets={[{ id: "a", name: "Wooden beginner set", count: 6, inches: 28, left: 3 }, { id: "b", name: "Carbon club set", count: 6, inches: 29, left: 0 }, { id: "c", name: "Youth set", count: 4, inches: 24, left: 5 }]} />,
  "arrow-distance-row": () => <ArrowDistanceRow distances={[10, 18, 30, 50]} defaultSelected={18} />,
  "arrow-lane-row": () => <ArrowLaneRow when="Sat 19 Oct, 10:00" defaultChosen={["2"]} lanes={[{ id: "1", label: "1", metres: 18, free: false }, { id: "2", label: "2", metres: 18, free: true }, { id: "3", label: "3", metres: 30, free: true }, { id: "4", label: "4", metres: 30, free: true }, { id: "5", label: "5", metres: 50, free: false }, { id: "6", label: "6", metres: 50, free: true }]} />,
  "arrow-round-row": () => <ArrowRoundRow round="Practice round, 18 m" ends={[[9, 10, 7], [8, 8, "M"], [10, 9, 9]]} />,
  "arrow-safety-row": () => <ArrowSafetyRow givenBy="Dee Okafor" points={[{ id: "a", text: "Where the shooting line is", covered: true }, { id: "b", text: "When the range is open to shoot", covered: true }, { id: "c", text: "Collecting arrows", covered: false }]} />,
  "arrow-quiver-row": () => <ArrowQuiverRow defaultCounts={{ hip: 1 }} quivers={[{ id: "hip", name: "Hip quiver", fee: 2, left: 4 }, { id: "back", name: "Back quiver", fee: 3, left: 0 }, { id: "ground", name: "Ground quiver", fee: 1.5, left: 6 }]} />,
  "arrow-course-row": () => <ArrowCourseRow course="Beginner course, 4 weeks" startsOn="Mon 4 Nov" places={8} taken={5} price={60} sessions={[{ label: "Stance and grip" }, { label: "Draw and release" }, { label: "Aiming" }, { label: "First scored round" }]} />,
  "arrow-guard-row": () => <ArrowGuardRow defaultArm="left" defaultSelected="m" sizes={[{ id: "s", label: "Small", range: "Forearm 18 to 21 cm", left: 0 }, { id: "m", label: "Medium", range: "Forearm 22 to 25 cm", left: 3 }, { id: "l", label: "Large", range: "Forearm 26 to 29 cm", left: 2 }]} />,
  "arrow-flag-row": () => <ArrowFlagRow readAt="14:05" flags={[{ id: "a", label: "18 m line", level: 1, from: "west" }, { id: "b", label: "30 m line", level: 2, from: "west" }, { id: "c", label: "50 m line", level: 3, from: "north west" }]} />,
  "arrow-officer-row": () => <ArrowOfficerRow officers={[{ id: "a", name: "Dee Okafor", shift: "10:00 to 14:00", duty: "on", lead: true }, { id: "b", name: "Tom Hale", shift: "10:00 to 12:00", duty: "break" }, { id: "c", name: "Ines Varga", shift: "14:00 to 18:00", duty: "off" }]} />,
  "arrow-club-row": () => <ArrowClubRow plan="Adult club membership" state="active" since="Mar 2023" expiresOn="12 Nov" daysLeft={24} used={4} included={10} />,
};
