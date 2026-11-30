"use client";

import * as React from "react";
import {
  MolarArrivalRow, MolarChairRow, MolarSlotRow, MolarRecallRow, MolarFormRow, MolarConsentRow, MolarChartRow, MolarEstimateRow, MolarCoverRow, MolarClaimRow, MolarPlanRow, MolarTrayRow,
} from "@goatui/react";

export const MOLAR_DEMOS: Record<string, () => React.ReactElement> = {
  "molar-arrival-row": () => <MolarArrivalRow patient="Priya Nand" time="09:00" state="arrived" arrivedAt="08:55" />,
  "molar-chair-row": () => <MolarChairRow chairs={[{ id: "a", name: "Chair 1", state: "busy", until: "09:40" }, { id: "b", name: "Chair 2", state: "free" }, { id: "c", name: "Chair 3", state: "cleaning", until: "09:15" }]} />,
  "molar-slot-row": () => <MolarSlotRow defaultSelected="a" slots={[{ id: "a", time: "Thu 09:30", with: "Dr Lowe", minutes: 30, open: true }, { id: "b", time: "Thu 10:00", with: "Dr Lowe", minutes: 30, open: false }, { id: "c", time: "Fri 14:15", with: "Hana, hygienist", minutes: 45, open: true }]} />,
  "molar-recall-row": () => <MolarRecallRow visit="Check-up and clean" lastVisit="3 Apr" dueOn="3 Oct" daysLeft={-12} />,
  "molar-form-row": () => <MolarFormRow forms={[{ id: "a", name: "Medical history", done: true }, { id: "b", name: "Contact details", done: true }, { id: "c", name: "Insurance card", done: false }]} />,
  "molar-consent-row": () => <MolarConsentRow consents={[{ id: "a", label: "X-rays", state: "signed", on: "2 Oct" }, { id: "b", label: "Photos for the record", state: "pending" }, { id: "c", label: "Text reminders", state: "declined", on: "2 Oct" }]} />,
  "molar-chart-row": () => <MolarChartRow teeth={[{ n: 3, mark: "filled" }, { n: 14, mark: "watch" }, { n: 17, mark: "missing" }]} />,
  "molar-estimate-row": () => <MolarEstimateRow lines={[{ id: "a", label: "Filling", price: 180, covered: true }, { id: "b", label: "Scale and polish", price: 95, covered: true }, { id: "c", label: "Whitening", price: 320, covered: false }]} />,
  "molar-cover-row": () => <MolarCoverRow limit={1000} used={400} renewsOn="1 Jan" />,
  "molar-claim-row": () => <MolarClaimRow steps={["Sent", "Received", "Assessed", "Paid"]} stepIndex={2} amount={275} />,
  "molar-plan-row": () => <MolarPlanRow total={300} instalments={6} paid={2} nextOn="4 Nov" />,
  "molar-tray-row": () => <MolarTrayRow trays={[{ id: "a", name: "Exam tray 4", stage: "ready" }, { id: "b", name: "Surgery tray 2", stage: "washing" }, { id: "c", name: "Exam tray 5", stage: "used" }]} />,
};
