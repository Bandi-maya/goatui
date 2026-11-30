"use client";

import * as React from "react";
import {
  StudioLevelRow, StudioPackRow, StudioDropRow, StudioCoverRow, StudioFloorRow, StudioShowRow, StudioCostumeRow, StudioWaitRow, StudioMirrorRow, StudioTrialRow, StudioStreakRow, StudioLockerRow,
} from "@goatui/react";

export const STUDIO_DEMOS: Record<string, () => React.ReactElement> = {
  "studio-level-row": () => <StudioLevelRow defaultSelected="hip" levels={["Beginner", "Improver", "Intermediate", "Advanced"]} styles={[{ id: "bal", name: "Ballet", levelIndex: 0, perWeek: 2 }, { id: "hip", name: "Hip hop", levelIndex: 1, perWeek: 3 }, { id: "sal", name: "Salsa", levelIndex: 2, perWeek: 1 }]} />,
  "studio-pack-row": () => <StudioPackRow pack="10 class pack" total={10} left={6} expiresOn="12 Nov" daysLeft={24} />,
  "studio-drop-row": () => <StudioDropRow yourId="stu" packPerClass={9} rates={[{ id: "peak", label: "Peak", price: 16, note: "Weekdays after 17:00" }, { id: "off", label: "Off peak", price: 12, note: "Weekdays before 17:00" }, { id: "stu", label: "Student", price: 10, note: "With a student card" }]} />,
  "studio-cover-row": () => <StudioCoverRow lesson="Salsa improvers" when="Thu 17 Oct, 19:00" usualTeacher="Ana Reyes" coverTeacher="Sam Brook" state="cover" notedAt="Tue 15 Oct, 09:10" />,
  "studio-floor-row": () => <StudioFloorRow floors={[{ id: "a", room: "Studio 1", floor: "Sprung wood", footwear: [{ label: "Bare feet", allowed: true }, { label: "Tap shoes", allowed: false }] }, { id: "b", room: "Studio 2", floor: "Vinyl", footwear: [{ label: "Bare feet", allowed: true }, { label: "Tap shoes", allowed: true }] }]} />,
  "studio-show-row": () => <StudioShowRow showcase="Autumn showcase" showcaseOn="Sat 9 Nov" daysToGo={26} attended={3} required={5} nextRehearsal="Sat 12 Oct, 10:00" />,
  "studio-costume-row": () => <StudioCostumeRow deadline="Fri 18 Oct" items={[{ id: "a", name: "Tunic", size: "M", price: 28, state: "arrived" }, { id: "b", name: "Leggings", size: "M", price: 14, state: "ordered" }, { id: "c", name: "Hair clips", price: 5, state: "notOrdered" }]} />,
  "studio-wait-row": () => <StudioWaitRow lesson="Hip hop improvers, Wed 19:00" place={3} queueLength={7} state="offered" holdUntil="18:30" onTake={() => {}} onPass={() => {}} />,
  "studio-mirror-row": () => <StudioMirrorRow defaultSelected="s1" rooms={[{ id: "s1", name: "Studio 1", mirrors: ["north", "west"], capacity: 20, free: true }, { id: "s2", name: "Studio 2", mirrors: ["north"], capacity: 12, free: false }, { id: "s3", name: "Studio 3", mirrors: [], capacity: 8, free: true }]} />,
  "studio-trial-row": () => <StudioTrialRow offer="First class trial" price={0} state="booked" booked="Salsa beginners, Thu 17 Oct, 18:00" note="Credited to your first pack" />,
  "studio-streak-row": () => <StudioStreakRow weeks={[{ id: "1", label: "2 Sep", attended: true }, { id: "2", label: "9 Sep", attended: false }, { id: "3", label: "16 Sep", attended: true }, { id: "4", label: "23 Sep", attended: true }, { id: "5", label: "30 Sep", attended: true }, { id: "6", label: "7 Oct", attended: true }, { id: "7", label: "14 Oct" }, { id: "8", label: "21 Oct" }]} />,
  "studio-locker-row": () => <StudioLockerRow locker="14" endsOn="30 Nov" daysLeft={12} defaultSelected="month" terms={[{ id: "week", label: "One week", fee: 4 }, { id: "month", label: "One month", fee: 12 }, { id: "term", label: "Full term", fee: 30 }]} />,
};
