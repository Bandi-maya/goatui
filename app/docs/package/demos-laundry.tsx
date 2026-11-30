"use client";

import * as React from "react";
import {
  BagTagRow, BundleBalanceRow, CareLabelRow, DriverOnTheWayTile, ExpressTurnaroundRow, GarmentCountRow, ItemPriceRow,
  LaundryDeliveryReadyRow, LaundryPickupWindowRow, MissingItemClaimRow, StainNoteRow, WashProgramChoiceRow,
} from "@goatui/react";

export const LAUNDRY_DEMOS: Record<string, () => React.ReactElement> = {
  "laundry-pickup-window-row": () => <div className="flex w-full max-w-md flex-col gap-2"><LaundryPickupWindowRow day="Tue 9 Sep" window="08:00 to 10:00" where="Front door, 14 Alder Lane" defaultSelected /><LaundryPickupWindowRow day="Tue 9 Sep" window="10:00 to 12:00" where="Front door, 14 Alder Lane" /><LaundryPickupWindowRow day="Tue 9 Sep" window="12:00 to 14:00" where="Front door, 14 Alder Lane" full /></div>,
  "garment-count-row": () => <GarmentCountRow order="Bag 1, weekly wash" items={[{ name: "Shirts", count: 6 }, { name: "Trousers", count: 3 }, { name: "Dresses", count: 2 }, { name: "Jackets", count: 1 }]} />,
  "stain-note-row": () => <div className="flex w-full max-w-md flex-col gap-2"><StainNoteRow garment="White shirt" location="Collar" stain="coffee, per the customer" state="noted" note="Result is not guaranteed" /><StainNoteRow garment="Wool coat" location="Left cuff" stain="ink" state="treating" /><StainNoteRow garment="Linen trousers" location="Knee" stain="grass" state="treated" /></div>,
  "wash-program-choice-row": () => <WashProgramChoiceRow defaultSelected="b" programs={[{ id: "a", name: "Wash and fold", detail: "Folded in a bag" }, { id: "b", name: "Wash and press", detail: "Hung on hangers" }, { id: "c", name: "Dry clean", detail: "Per item" }]} />,
  "express-turnaround-row": () => <ExpressTurnaroundRow currency="$" defaultSelected="std" options={[{ id: "std", label: "Standard", ready: "Fri 12 Sep", fee: 0 }, { id: "exp", label: "Express", ready: "Wed 10 Sep", fee: 5 }, { id: "same", label: "Same day", ready: "Tue 9 Sep, 18:00", fee: 12 }]} />,
  "item-price-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ItemPriceRow item="Shirt, wash and press" price={4.5} currency="$" quantity={6} /><ItemPriceRow item="Suit jacket, dry clean" price={11} currency="$" quantity={1} /></div>,
  "bag-tag-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BagTagRow tag="BT-3381" customer="Maya R." items={12} stage="washing" /><BagTagRow tag="BT-3377" customer="Tom K." items={5} stage="ready" /></div>,
  "laundry-delivery-ready-row": () => <div className="flex w-full max-w-md flex-col gap-2"><LaundryDeliveryReadyRow order="BT-3377" items={5} address="9 Quay Road" onBook={() => {}} /><LaundryDeliveryReadyRow order="BT-3370" items={8} address="2 Mill Court" window="Tue 18:00 to 20:00" /></div>,
  "bundle-balance-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BundleBalanceRow bundle="Monthly 30 items" used={12} total={30} renews="Renews 1 Oct" /><BundleBalanceRow bundle="Weekly 10 items" used={8} total={10} /><BundleBalanceRow bundle="Starter 5 items" used={5} total={5} /></div>,
  "care-label-row": () => <CareLabelRow garment="Navy wool coat" instructions={[{ label: "Dry clean only" }, { label: "Do not bleach" }, { label: "Cool iron", meaning: "As printed on the label" }]} />,
  "missing-item-claim-row": () => <div className="flex w-full max-w-md flex-col gap-2"><MissingItemClaimRow claim="C-0418" item="Blue wool scarf" status="searching" note="Checked the rail and the bags" onOpen={() => {}} /><MissingItemClaimRow claim="C-0411" item="Grey socks, one" status="found" /><MissingItemClaimRow claim="C-0402" item="Silk tie" status="received" /></div>,
  "driver-on-the-way-tile": () => <div className="flex flex-wrap gap-3"><DriverOnTheWayTile driver="Leo B." status="assigned" stopsAway={5} /><DriverOnTheWayTile driver="Leo B." status="on-way" minutes={14} stopsAway={2} /><DriverOnTheWayTile driver="Leo B." status="arrived" /></div>,
};
