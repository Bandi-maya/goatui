"use client";

import * as React from "react";
import {
  HangarHoursRow, HangarAircraftRow, HangarInstructorRow, HangarHobbsRow, HangarWeatherRow, HangarMedicalRow, HangarStageRow, HangarEndorseRow, HangarWrittenRow, HangarBillRow, HangarExamRow, HangarMaintRow,
} from "@goatui/react";

export const HANGAR_DEMOS: Record<string, () => React.ReactElement> = {
  "hangar-hours-row": () => <HangarHoursRow categories={[{ id: "dual", label: "Dual instruction", logged: 22.5, required: 20 }, { id: "solo", label: "Solo", logged: 6.5, required: 10 }, { id: "xc", label: "Cross-country", logged: 3, required: 5 }, { id: "night", label: "Night", logged: 1.5 }]} />,
  "hangar-aircraft-row": () => <HangarAircraftRow defaultSelected="a" aircraft={[{ id: "a", tail: "N123AB", type: "Cessna 172", seats: 4, available: true }, { id: "b", tail: "N456CD", type: "Piper Warrior", seats: 4, available: false }, { id: "c", tail: "N789EF", type: "Diamond DA20", seats: 2, available: true }]} />,
  "hangar-instructor-row": () => <HangarInstructorRow defaultSelected="a" instructors={[{ id: "a", name: "Dana Whitlock", rating: "Chief instructor", nextFree: "Thu 17 Oct, 09:00", taught: 3200, open: true }, { id: "b", name: "Ravi Nair", rating: "Instructor", nextFree: "Fri 18 Oct", taught: 850, open: false }]} />,
  "hangar-hobbs-row": () => <HangarHobbsRow tail="N123AB" start={1204.3} end={1205.7} rate={145} />,
  "hangar-weather-row": () => <HangarWeatherRow readAt="08:50" readings={[{ id: "w", label: "Wind", value: 12, unit: "kt", limit: 15, kind: "max" }, { id: "v", label: "Visibility", value: 8, unit: "km", limit: 5, kind: "min" }, { id: "c", label: "Cloud base", value: 1800, unit: "ft", limit: 2500, kind: "min" }]} />,
  "hangar-medical-row": () => <HangarMedicalRow certificate="Class 2 medical" state="expiring" expiresOn="27 Nov" daysLeft={40} />,
  "hangar-stage-row": () => <HangarStageRow stages={["Pre-solo", "Solo", "Cross-country", "Test preparation"]} stageIndex={1} hoursInStage={6.5} />,
  "hangar-endorse-row": () => <HangarEndorseRow endorsements={[{ id: "a", name: "Solo flight", givenOn: "3 Sep" }, { id: "b", name: "Solo in the circuit", givenOn: "10 Sep" }, { id: "c", name: "Cross-country solo" }, { id: "d", name: "Night flight" }]} />,
  "hangar-written-row": () => <HangarWrittenRow passMark={70} attempts={[{ id: "a", date: "2 Oct", score: 64 }, { id: "b", date: "16 Oct", score: 82 }]} />,
  "hangar-bill-row": () => <HangarBillRow lines={[{ id: "a", label: "Aircraft hire", qty: 1.4, unit: "h", rate: 145 }, { id: "b", label: "Instruction", qty: 1.8, unit: "h", rate: 60 }, { id: "c", label: "Landing fee", qty: 2, unit: "landings", rate: 8 }]} />,
  "hangar-exam-row": () => <HangarExamRow test="Practical test" examiner="Moira Teague" when="Wed 6 Nov, 10:00" state="confirmed" />,
  "hangar-maint-row": () => <HangarMaintRow tail="N123AB" inspections={[{ id: "a", label: "100 hour check", hoursLeft: 18.5, interval: 100 }, { id: "b", label: "50 hour check", hoursLeft: 0, interval: 50 }, { id: "c", label: "Annual", hoursLeft: 60, interval: 200 }]} />,
};
