"use client";

import * as React from "react";
import {
  ColonyStrengthMeterRow, FeedingScheduleRow, FlightWindowChip, FrameInventoryRow, HiveForageRow, HiveInspectionRow, HoneyHarvestYieldTile,
  HoneyJarBatchLabelRow, QueenStatusChip, SeasonalTaskRow, SwarmRiskAlertRow, VarroaMiteCountRow,
} from "@goatui/react";

export const APIARY_DEMOS: Record<string, () => React.ReactElement> = {
  "hive-inspection-row": () => <div className="flex w-full max-w-md flex-col gap-2"><HiveInspectionRow hive="Hive 3, Meadow yard" lastDate="Sat 7 Jun" daysSince={6} note="Brood pattern solid, 2 frames of stores" /><HiveInspectionRow hive="Hive 5, Meadow yard" lastDate="Sun 25 May" daysSince={19} /></div>,
  "queen-status-chip": () => <div className="flex flex-col items-start gap-2"><QueenStatusChip status="seen" ageYears={1} /><QueenStatusChip status="eggs-only" /><QueenStatusChip status="new-queen" /><QueenStatusChip status="queenless" /></div>,
  "honey-harvest-yield-tile": () => <div className="flex flex-wrap gap-3"><HoneyHarvestYieldTile harvest="Summer harvest" kg={86.4} hives={6} lastYearKg={83.2} /><HoneyHarvestYieldTile harvest="Spring harvest" kg={22} hives={6} lastYearKg={23.5} /></div>,
  "colony-strength-meter-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ColonyStrengthMeterRow hive="Hive 1" frames={9} /><ColonyStrengthMeterRow hive="Hive 3" frames={6} /><ColonyStrengthMeterRow hive="Hive 6" frames={3} /></div>,
  "varroa-mite-count-row": () => <div className="flex w-full max-w-md flex-col gap-2"><VarroaMiteCountRow hive="Hive 1" per100={1} testedOn="Mon 2 Jun" /><VarroaMiteCountRow hive="Hive 3" per100={4} testedOn="Mon 2 Jun" /><VarroaMiteCountRow hive="Hive 6" per100={8} testedOn="Mon 2 Jun" /></div>,
  "swarm-risk-alert-row": () => <div className="flex w-full max-w-md flex-col gap-2"><SwarmRiskAlertRow hive="Hive 1" risk="low" reasons={[]} /><SwarmRiskAlertRow hive="Hive 3" risk="medium" reasons={["Brood box nearly full", "Strong nectar flow"]} /><SwarmRiskAlertRow hive="Hive 4" risk="high" reasons={["Queen cells seen", "Drones flying heavily"]} /></div>,
  "feeding-schedule-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FeedingScheduleRow hive="Hive 2" feed="1:1 sugar syrup" amount="2 litres" daysUntil={-2} /><FeedingScheduleRow hive="Hive 4" feed="Pollen patty" amount="1 patty" daysUntil={0} /><FeedingScheduleRow hive="Hive 6" feed="1:1 sugar syrup" amount="2 litres" daysUntil={3} defaultFed /></div>,
  "hive-forage-row": () => <HiveForageRow yard="Meadow yard" hives={6} range="3 km" plants={[{ name: "White clover", bloom: "blooming" }, { name: "Bramble", bloom: "soon" }, { name: "Hawthorn", bloom: "ending" }, { name: "Lime trees", bloom: "soon" }]} />,
  "frame-inventory-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FrameInventoryRow item="Deep frames" have={48} need={60} /><FrameInventoryRow item="Queen excluders" have={8} need={6} /></div>,
  "honey-jar-batch-label-row": () => <div className="flex w-full max-w-md flex-col gap-2"><HoneyJarBatchLabelRow batch="B-2026-07" source="Wildflower" jars={64} grams={340} harvested="Sat 12 Jul" printed={false} /><HoneyJarBatchLabelRow batch="B-2026-05" source="Spring blossom" jars={30} grams={227} harvested="Sun 18 May" printed /></div>,
  "seasonal-task-row": () => <div className="flex w-full max-w-md flex-col gap-2"><SeasonalTaskRow task="Add supers before the main flow" season="spring" due="by mid May" defaultDone /><SeasonalTaskRow task="Remove supers and extract honey" season="summer" due="late July" /><SeasonalTaskRow task="Fit mouse guards" season="autumn" /></div>,
  "flight-window-chip": () => <div className="flex flex-col items-start gap-2"><FlightWindowChip tempC={21} windKph={12} rain={false} /><FlightWindowChip tempC={10} windKph={14} rain={false} /><FlightWindowChip tempC={9} windKph={32} rain /></div>,
};
