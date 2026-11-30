"use client";

import type { ReactNode } from "react";
import { ShiftRoster, ShiftSwapCard, AvailabilityPicker, TimeOffRing, TimesheetRow, ClockInWidget, OvertimeBanner, CoverageHeatmap, PayrollSummary, OnboardingTaskRow, OrgChartNode, ReviewScoreCard } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

/** Live examples for the workforce docs pages. */
export const WORKFORCE_DEMOS: Record<string, () => ReactNode> = {
  "shift-roster": () => <ShiftRoster people={[{ id: "a", name: "Ana Ruiz", role: "Barista" }, { id: "b", name: "Bo Chen", role: "Lead" }]} days={["Mon", "Tue", "Wed"]} shifts={[{ id: "1", personId: "a", day: 0, start: "08:00", end: "16:00" }, { id: "2", personId: "b", day: 1, start: "12:00", end: "20:00", label: "Close" }]} onAddShift={() => {}} />,
  "shift-swap-card": () => box(<ShiftSwapCard offered={{ who: "Ana", when: "Mon 08:00 to 16:00" }} requested={{ who: "Bo", when: "Tue 12:00 to 20:00" }} note="Ana has a dentist appointment on Monday." />),
  "availability-picker": () => box(<AvailabilityPicker days={["Mon", "Tue", "Wed", "Thu", "Fri"]} slots={["AM", "PM", "Eve"]} defaultValue={{ Mon: ["AM", "PM"] }} />),
  "time-off-ring": () => <TimeOffRing total={25} used={9} pending={3} />,
  "timesheet-row": () => box(<TimesheetRow name="Ana Ruiz" period="Nov 17 to 23" days={[9, 9, 8, 10, 9, 0, 0]} />),
  "clock-in-widget": () => <ClockInWidget />,
  "overtime-banner": () => box(<OvertimeBanner hours={43} limit={40} onReview={() => {}} />),
  "coverage-heatmap": () => <CoverageHeatmap rows={["Morning", "Noon", "Evening"]} columns={["Mon", "Tue", "Wed", "Thu"]} cells={[[{ staffed: 3, required: 3 }, { staffed: 2, required: 3 }, { staffed: 4, required: 3 }, { staffed: 3, required: 3 }], [{ staffed: 5, required: 5 }, { staffed: 5, required: 5 }, { staffed: 3, required: 5 }, { staffed: 5, required: 5 }], [{ staffed: 2, required: 2 }, { staffed: 1, required: 2 }, { staffed: 2, required: 2 }, { staffed: 2, required: 2 }]]} />,
  "payroll-summary": () => box(<PayrollSummary period="Nov 1 to 15" headcount={12} earnings={[{ label: "Regular wages", amount: 28400 }, { label: "Overtime", amount: 1850 }]} deductions={[{ label: "Tax withheld", amount: 6120 }, { label: "Benefits", amount: 2300 }]} />),
  "onboarding-task-row": () => box(<div className="space-y-2"><OnboardingTaskRow title="Sign employment contract" owner="HR" due="Mon" overdue /><OnboardingTaskRow title="Set up laptop" owner="IT" due="Wed" defaultChecked /></div>),
  "org-chart-node": () => box(<ul role="tree" className="space-y-2"><OrgChartNode name="Cy Lee" title="CTO"><OrgChartNode name="Di Ray" title="Engineering manager" reports={4} /><OrgChartNode name="Eli Fox" title="Design lead" /></OrgChartNode></ul>),
  "review-score-card": () => box(<ReviewScoreCard person="Ana Ruiz" cycle="2026 H2" competencies={[{ id: "a", label: "Craft", score: 5 }, { id: "b", label: "Teamwork", score: 4 }, { id: "c", label: "Ownership", score: 3 }]} comment="Strong delivery, keep growing ownership." onAcknowledge={() => {}} />),
};
