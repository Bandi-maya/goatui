"use client";

import * as React from "react";
import {
  ApplianceLoadRow, BillRangeTile, BinDayRow, CarbonWeekTile, ChargeScheduleRow, EcoGoalStairs, EnergyTipCard, HomeBatteryTile, HourlyEnergyBars, SolarOutputTile,
  TariffBandStrip, WaterUseRow,
} from "@goatui/react";

const BANDS = Array.from({ length: 24 }, (_, h) => (h < 6 ? "off" : h >= 17 && h < 21 ? "peak" : "standard")) as ("off" | "standard" | "peak")[];

export const ENERGY_DEMOS: Record<string, () => React.ReactElement> = {
  "hourly-energy-bars": () => <HourlyEnergyBars typicalDay={9} hours={[0.2, 0.2, 0.2, 0.2, 0.3, 0.6, 1.1, 1.4, 0.8, 0.5, 0.4, 0.5, 0.7, 0.6]} />,
  "solar-output-tile": () => <div className="flex flex-col gap-3"><SolarOutputTile kw={3.2} peakKw={5} todayKwh={12.4} useKw={1.1} /><SolarOutputTile kw={0} peakKw={5} todayKwh={14.8} useKw={0.6} /></div>,
  "appliance-load-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><ApplianceLoadRow name="Air conditioner" kwh={4.2} totalKwh={11} state="on" watts={1400} /><ApplianceLoadRow name="Fridge" kwh={1.4} totalKwh={11} state="on" watts={90} /><ApplianceLoadRow name="TV and box" kwh={0.4} totalKwh={11} state="standby" watts={18} /></ul>,
  "carbon-week-tile": () => <CarbonWeekTile lastWeekKg={42} days={[{ label: "Mon", kg: 6.1 }, { label: "Tue", kg: 5.4 }, { label: "Wed", kg: 4.9 }, { label: "Thu", kg: 7.2 }, { label: "Fri", kg: 5.0 }, { label: "Sat", kg: 3.8 }, { label: "Sun", kg: 4.1 }]} />,
  "tariff-band-strip": () => <TariffBandStrip bands={BANDS} now={15} prices={{ off: "Rs 4", standard: "Rs 7", peak: "Rs 11" }} />,
  "charge-schedule-row": () => <div className="flex w-full max-w-md flex-col gap-3"><ChargeScheduleRow vehicle="Tata Nexon EV" window="23:00 to 06:00" percent={38} target={80} state="scheduled" /><ChargeScheduleRow vehicle="Scooter" window="01:00 to 04:00" percent={72} target={90} state="charging" defaultEnabled={false} /></div>,
  "home-battery-tile": () => <div className="flex flex-col gap-3"><HomeBatteryTile percent={62} capacityKwh={10} flow="discharging" kw={1.2} homeKw={1.4} /><HomeBatteryTile percent={12} capacityKwh={10} flow="charging" kw={2.4} /></div>,
  "bill-range-tile": () => <div className="flex flex-col gap-3"><BillRangeTile low={84} high={112} budget={100} currency="$" /><BillRangeTile low={60} high={78} budget={100} currency="$" period="Last month" /></div>,
  "energy-tip-card": () => { const [open, setOpen] = React.useState(true); return open ? <EnergyTipCard title="Wash at 30 C" detail="Most loads clean as well as hot washes and use about 40% less energy." saves="Rs 180" effort="easy" onDone={() => setOpen(false)} onDismiss={() => setOpen(false)} /> : <p className="text-sm text-muted-foreground">Tip cleared.</p>; },
  "bin-day-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><BinDayRow bin="Recycling" day="Thu 5 Dec" accepts="Paper, glass, tins" daysAway={1} /><BinDayRow bin="Garden waste" day="Mon 9 Dec" accepts="Leaves and cuttings" daysAway={5} /><BinDayRow bin="General waste" day="Fri 29 Nov" accepts="Non recyclable" daysAway={0} defaultPutOut /></ul>,
  "water-use-row": () => <div className="flex w-full max-w-md flex-col gap-3"><WaterUseRow litres={118} typical={150} overnight={1} /><WaterUseRow litres={196} typical={150} overnight={14} label="Water, bathroom meter" /></div>,
  "eco-goal-stairs": () => <div className="flex flex-col gap-3"><EcoGoalStairs goal="Cut home carbon by 25%" reached={3} steps={6} next="Switch two rooms to LED" /><EcoGoalStairs goal="Zero landfill month" reached={4} steps={4} /></div>,
};
