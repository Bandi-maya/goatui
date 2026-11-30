"use client";

import type { ReactNode } from "react";
import { CarbonFootprintTile } from "../../../packages/react/src/components/carbon-footprint-tile";
import { EnergySourceMixBar } from "../../../packages/react/src/components/energy-source-mix-bar";
import { OffsetProjectCard } from "../../../packages/react/src/components/offset-project-card";
import { EcoActionRow } from "../../../packages/react/src/components/eco-action-row";
import { RecyclingScheduleRow } from "../../../packages/react/src/components/recycling-schedule-row";
import { WaterUsageGauge } from "../../../packages/react/src/components/water-usage-gauge";
import { EmissionsCategoryList } from "../../../packages/react/src/components/emissions-category-list";
import { EcoScoreBadge } from "../../../packages/react/src/components/eco-score-badge";
import { EcoTipCard } from "../../../packages/react/src/components/eco-tip-card";
import { PledgeSliderRow } from "../../../packages/react/src/components/pledge-slider-row";
import { EcoHabitStreakStrip } from "../../../packages/react/src/components/eco-habit-streak-strip";
import { CommuteModeRow } from "../../../packages/react/src/components/commute-mode-row";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

/** Live examples for the sustainability docs pages. */
export const ECO_DEMOS: Record<string, () => ReactNode> = {
  "carbon-footprint-tile": () => box(<CarbonFootprintTile value={412} period="November" history={[520, 480, 455, 440]} />),
  "energy-source-mix-bar": () => box(<EnergySourceMixBar sources={[{ id: "s", label: "Solar", value: 34, renewable: true, color: "#d97706" }, { id: "w", label: "Wind", value: 26, renewable: true, color: "#2563eb" }, { id: "h", label: "Hydro", value: 12, renewable: true, color: "#0891b2" }, { id: "g", label: "Gas", value: 28, color: "#6b7280" }]} />),
  "offset-project-card": () => box(<OffsetProjectCard name="Coastal mangrove restoration" kind="Nature-based" location="Kerala, India" funded={640} target={1000} pricePerTonne={18} />),
  "eco-action-row": () => box(<div className="space-y-2"><EcoActionRow title="Cycle to work" savingKg={2.1} hint="Instead of driving 12 km" /><EcoActionRow title="Cold wash" savingKg={0.6} defaultChecked /></div>),
  "recycling-schedule-row": () => box(<div className="space-y-2"><RecyclingScheduleRow stream="Paper and card" date="Thu 4 Dec" daysUntil={1} note="Blue bin" defaultReminder /><RecyclingScheduleRow stream="Glass" date="Mon 8 Dec" daysUntil={5} /></div>),
  "water-usage-gauge": () => <div className="mx-auto w-fit"><WaterUsageGauge used={118} budget={150} /></div>,
  "emissions-category-list": () => box(<EmissionsCategoryList categories={[{ id: "t", label: "Transport", kg: 182 }, { id: "h", label: "Home energy", kg: 121 }, { id: "f", label: "Food", kg: 74 }, { id: "s", label: "Shopping", kg: 35 }]} />),
  "eco-score-badge": () => <div className="mx-auto w-fit"><EcoScoreBadge score={64} /></div>,
  "eco-tip-card": () => box(<EcoTipCard tips={[{ id: "1", title: "Lower the thermostat by 1 degree", body: "It can cut heating energy by about 6 percent." }, { id: "2", title: "Air-dry a load", body: "Skipping the dryer once a week saves roughly 2 kg CO2e." }, { id: "3", title: "Batch your errands", body: "One longer trip beats several short cold-start ones." }]} />),
  "pledge-slider-row": () => box(<PledgeSliderRow label="Car-free days per week" min={0} max={7} unit="days" current={2} />),
  "eco-habit-streak-strip": () => box(<EcoHabitStreakStrip habit="Meat-free day" onToggle={() => {}} days={[{ id: "1", label: "Fri", done: false }, { id: "2", label: "Sat", done: true }, { id: "3", label: "Sun", done: true }, { id: "4", label: "Mon", done: true }, { id: "5", label: "Tue", done: false }, { id: "6", label: "Wed", done: true }, { id: "7", label: "Thu", done: true }]} />),
  "commute-mode-row": () => box(<CommuteModeRow distanceKm={12} defaultValue="bus" modes={[{ id: "car", label: "Car", kgPerKm: 0.17 }, { id: "bus", label: "Bus", kgPerKm: 0.09 }, { id: "bike", label: "Bike", kgPerKm: 0 }]} />),
};
