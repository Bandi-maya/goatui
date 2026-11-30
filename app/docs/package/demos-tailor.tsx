"use client";

import * as React from "react";
import {
  AlterationFittingSlotRow, AlterationPriceRow, BenchWorkloadTile, FabricSwatchChoiceRow, GarmentDropoffTicketRow, GarmentPhotoRow,
  GarmentRailReadyRow, HemTakeInMeasureRow, MadeToMeasureStageRow, MeasurementHistoryTile, RepairJobRow, RushUpgradeRow,
} from "@goatui/react";

export const TAILOR_DEMOS: Record<string, () => React.ReactElement> = {
  "garment-dropoff-ticket-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GarmentDropoffTicketRow ticket="T-20418" garment="Navy wool jacket" customer="Maya R." jobs={["Shorten sleeves", "Take in waist"]} daysUntilDue={3} /><GarmentDropoffTicketRow ticket="T-20402" garment="Grey trousers" customer="Tom K." jobs={["Hem"]} daysUntilDue={0} /><GarmentDropoffTicketRow ticket="T-20390" garment="Linen dress" customer="Ana L." jobs={["Replace zip"]} daysUntilDue={-2} /></div>,
  "hem-takein-measure-row": () => <div className="flex w-full max-w-md flex-col gap-2"><HemTakeInMeasureRow area="Trouser hem" currentCm={102} targetCm={99} defaultConfirmed /><HemTakeInMeasureRow area="Jacket waist" currentCm={84} targetCm={86} /></div>,
  "alteration-fitting-slot-row": () => <div className="flex w-full max-w-md flex-col gap-2"><AlterationFittingSlotRow customer="Maya R." time="10:00" garment="Navy wool jacket" minutes={20} status="booked" onArrive={() => {}} /><AlterationFittingSlotRow customer="Tom K." time="10:30" garment="Grey trousers" minutes={15} status="arrived" /><AlterationFittingSlotRow customer="Ana L." time="11:00" garment="Linen dress" minutes={30} status="done" /></div>,
  "alteration-price-row": () => <div className="flex w-full max-w-md flex-col gap-2"><AlterationPriceRow service="Shorten trouser hem" price={14} currency="$" turnaround="3 days" defaultAdded /><AlterationPriceRow service="Replace jacket lining" price={85} currency="$" turnaround="10 days" /></div>,
  "rush-upgrade-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RushUpgradeRow standardReady="Fri 12 Sep" rushReady="Wed 10 Sep" fee={10} currency="$" /><RushUpgradeRow standardReady="Fri 12 Sep" rushReady="Wed 10 Sep" fee={10} currency="$" defaultRush /></div>,
  "fabric-swatch-choice-row": () => <FabricSwatchChoiceRow defaultSelected="b" swatches={[{ id: "a", name: "Charcoal", pattern: "plain", composition: "wool" }, { id: "b", name: "Navy pinstripe", pattern: "stripe", composition: "wool blend" }, { id: "c", name: "Windowpane", pattern: "check", composition: "wool" }, { id: "d", name: "Tweed", pattern: "herringbone", composition: "wool" }]} />,
  "garment-rail-ready-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GarmentRailReadyRow position="Rail B, slot 14" ticket="T-20381" garment="Navy wool jacket" balance={0} onHandOver={() => {}} /><GarmentRailReadyRow position="Rail B, slot 15" ticket="T-20384" garment="Grey trousers" balance={12} currency="$" onHandOver={() => {}} /></div>,
  "repair-job-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RepairJobRow kind="patch" location="Left knee" price={12} currency="$" state="waiting" /><RepairJobRow kind="zip" location="Jacket front" price={22} currency="$" state="working" /><RepairJobRow kind="button" count={3} location="Shirt cuffs" price={6} currency="$" state="done" /></div>,
  "made-to-measure-stage-row": () => <div className="flex w-full max-w-md flex-col gap-2"><MadeToMeasureStageRow suit="Two piece suit, navy" stage={3} eta="Ready for collection 14 Nov" /><MadeToMeasureStageRow suit="Waistcoat, charcoal" stage={6} /></div>,
  "measurement-history-tile": () => <MeasurementHistoryTile customer="Maya R." measure="Waist" entries={[{ date: "12 Jan", value: 80 }, { date: "12 Mar", value: 78 }, { date: "9 Sep", value: 76 }]} />,
  "bench-workload-tile": () => <div className="flex flex-wrap gap-3"><BenchWorkloadTile bench="Bench 1" booked={14} capacity={30} jobs={9} /><BenchWorkloadTile bench="Bench 2" booked={26} capacity={30} jobs={17} /><BenchWorkloadTile bench="Bench 3" booked={30} capacity={30} jobs={21} /></div>,
  "garment-photo-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GarmentPhotoRow garment="Navy wool jacket" photos={[{ label: "Front" }, { label: "Sleeve pinned" }, { label: "Lining tear" }, { label: "Label" }]} onAdd={() => {}} /></div>,
};
