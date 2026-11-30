"use client";

import * as React from "react";
import {
  HearTestRow, HearSideRow, HearBatteryRow, HearDomeRow, HearProgrammeRow, HearWaxRow, HearVisitRow, HearWarrantyRow, HearKitRow, HearLoanRow, HearRepairRow, HearRemindRow,
} from "@goatui/react";

export const HEARING_DEMOS: Record<string, () => React.ReactElement> = {
  "hear-test-row": () => <HearTestRow testedOn="12 Mar 2024" nextOn="12 Mar 2025" daysToNext={12} history={[{ id: "a", date: "9 Mar 2023", place: "Marlow Hearing Clinic" }, { id: "b", date: "2 Mar 2022", place: "Marlow Hearing Clinic" }]} />,
  "hear-side-row": () => <HearSideRow defaultSelected="left" options={[{ id: "left", note: "Aid fitted" }, { id: "right", note: "Aid fitted" }, { id: "both" }]} />,
  "hear-battery-row": () => <HearBatteryRow batteryType="size 312" aids={[{ id: "l", side: "Left aid", daysLeft: 6 }, { id: "r", side: "Right aid", daysLeft: 2 }]} />,
  "hear-dome-row": () => <HearDomeRow domeType="Closed dome" defaultLeft="m" defaultRight="l" sizes={[{ id: "s", label: "S", mm: 6 }, { id: "m", label: "M", mm: 8 }, { id: "l", label: "L", mm: 10 }]} />,
  "hear-programme-row": () => <HearProgrammeRow defaultSelected="rest" defaultVolume={3} programmes={[{ id: "day", name: "Everyday", note: "Balanced for most places" }, { id: "rest", name: "Restaurant", note: "Favours the voice in front" }, { id: "music", name: "Music", note: "Wider sound" }, { id: "phone", name: "Phone", note: "Streams from the handset" }]} />,
  "hear-wax-row": () => <HearWaxRow checks={[{ id: "l", ear: "Left ear", result: "clear", checkedOn: "12 Mar" }, { id: "r", ear: "Right ear", result: "some", checkedOn: "12 Mar" }]} />,
  "hear-visit-row": () => <HearVisitRow onReschedule={() => {}} visits={[{ id: "a", label: "Fitting", date: "Tue 1 Oct", state: "done" }, { id: "b", label: "First adjustment", date: "Tue 22 Oct", state: "next" }, { id: "c", label: "Follow up", date: "Tue 3 Dec", state: "later" }]} />,
  "hear-warranty-row": () => <HearWarrantyRow terms={[{ id: "a", name: "Parts and repairs", endsOn: "1 Oct 2026", daysLeft: 214 }, { id: "b", name: "Loss and damage", endsOn: "21 Oct 2025", daysLeft: 20 }, { id: "c", name: "Free adjustments", endsOn: "1 Oct 2024", daysLeft: -3 }]} />,
  "hear-kit-row": () => <HearKitRow defaultHave={["brush", "wipes", "dryer"]} items={[{ id: "brush", name: "Cleaning brush", detail: "Replace every 3 months" }, { id: "wipes", name: "Wipes" }, { id: "dryer", name: "Drying box" }, { id: "filter", name: "Spare wax filters", detail: "Pack of 8" }]} />,
  "hear-loan-row": () => <HearLoanRow model="Loan aid, behind the ear" serial="LN-0417" lentOn="9 Oct" dueOn="23 Oct" daysLeft={2} />,
  "hear-repair-row": () => <HearRepairRow item="Right aid" ticket="RP-3392" current="lab" stages={[{ id: "in", label: "Received", date: "8 Oct" }, { id: "lab", label: "At the lab", date: "10 Oct" }, { id: "fix", label: "Repaired" }, { id: "ready", label: "Ready to collect" }]} />,
  "hear-remind-row": () => <HearRemindRow appointment="Hearing aid check" when="Tue 22 Oct, 10:30" defaultOn={["text"]} channels={[{ id: "text", label: "Text message", lead: "1 day before" }, { id: "mail", label: "Email", lead: "2 days before" }, { id: "call", label: "Phone call", lead: "2 hours before" }]} />,
};
