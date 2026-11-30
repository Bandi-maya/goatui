"use client";

import * as React from "react";
import {
  RangeBayRow, RangeBucketRow, RangeHireRow, RangeLessonRow, RangeLightRow, RangeSwingRow, RangeMatRow, RangeWindRow, RangeCoachRow, RangeTierRow, RangeTimeRow, RangeCloseRow,
} from "@goatui/react";

export const RANGE_DEMOS: Record<string, () => React.ReactElement> = {
  "range-bay-row": () => <RangeBayRow defaultSelected="b7" bays={[{ id: "b5", number: "5", state: "taken" }, { id: "b6", number: "6", state: "free" }, { id: "b7", number: "7", state: "free" }, { id: "b8", number: "8", state: "held" }, { id: "b9", number: "9", state: "free" }, { id: "b10", number: "10", state: "taken" }, { id: "b11", number: "11", state: "free" }, { id: "b12", number: "12", state: "free" }]} />,
  "range-bucket-row": () => <RangeBucketRow defaultSelected="m" defaultCount={2} buckets={[{ id: "s", name: "Small", balls: 30, price: 5 }, { id: "m", name: "Medium", balls: 50, price: 7 }, { id: "l", name: "Large", balls: 100, price: 12 }]} />,
  "range-hire-row": () => <RangeHireRow hands={["Right", "Left"]} defaultHired={["i7", "dr"]} clubs={[{ id: "dr", name: "Driver", fee: 4 }, { id: "i7", name: "7 iron", fee: 3 }, { id: "pw", name: "Pitching wedge", fee: 3 }, { id: "bag", name: "Bag", fee: 0 }]} />,
  "range-lesson-row": () => <RangeLessonRow defaultSelected="b" slots={[{ id: "a", time: "09:30", coach: "Sam Brook", minutes: 30, left: 0, price: 35 }, { id: "b", time: "10:30", coach: "Ana Reyes", minutes: 30, left: 1, price: 35 }, { id: "c", time: "11:30", coach: "Sam Brook", minutes: 45, left: 3, price: 50 }]} />,
  "range-light-row": () => <RangeLightRow lightsOn nextChange="22:00" windows={[{ id: "a", label: "Morning", from: "06:30", to: "08:00" }, { id: "b", label: "Evening", from: "17:30", to: "22:00" }]} />,
  "range-swing-row": () => <RangeSwingRow minutes={35} clubs={[{ id: "a", club: "Driver", swings: 10 }, { id: "b", club: "7 iron", swings: 22 }, { id: "c", club: "Pitching wedge", swings: 12 }]} />,
  "range-mat-row": () => <RangeMatRow defaultSelected="grass" options={[{ id: "mat", left: 0, note: "Covered bays" }, { id: "grass", left: 3, note: "Open air" }]} />,
  "range-wind-row": () => <RangeWindRow speed={14} fromDegrees={270} gust={22} readAt="10:15" note="Flags on the 150 marker are steady." />,
  "range-coach-row": () => <RangeCoachRow notes={[{ id: "a", date: "12 Oct", coach: "Ana Reyes", text: "Worked on the grip and stance with the 7 iron." }, { id: "b", date: "28 Sep", coach: "Sam Brook", text: "Short game session, pitching wedge only." }, { id: "c", date: "9 Sep", coach: "Sam Brook", text: "First lesson, set up and ball position." }]} />,
  "range-tier-row": () => <RangeTierRow currentId="silver" tiers={[{ id: "basic", name: "Basic", monthly: 15, buckets: 2 }, { id: "silver", name: "Silver", monthly: 29, buckets: 5, note: "Lessons at member rates" }, { id: "gold", name: "Gold", monthly: 45, buckets: 10, note: "Lessons at member rates" }]} />,
  "range-time-row": () => <RangeTimeRow bay="Bay 7" minutesLeft={8} sessionMinutes={60} />,
  "range-close-row": () => <RangeCloseRow closesAt="22:00" lastBucket="21:30" minutesToClose={135} leads={[10, 15, 30]} defaultAlertOn defaultLead={15} />,
};
