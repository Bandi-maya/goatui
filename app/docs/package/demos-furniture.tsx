"use client";

import * as React from "react";
import {
  AccessNoteRow, AssemblyPriceRow, BackorderEtaRow, FlatpackBoxCountRow, FurnitureReturnsWindowRow, HaulAwayRow,
  MissingPartClaimRow, ProtectionPlanRow, RoomDeliverySlotRow, ShowroomSlotRow, SofaSwatchPickRow, SpaceFitCheckRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const FURNITURE_DEMOS: Record<string, () => React.ReactElement> = {
  "sofa-swatch-pick-row": () => <SofaSwatchPickRow defaultSelected="oat" swatches={[{ id: "oat", name: "Oatmeal", material: "Woven cotton blend" }, { id: "moss", name: "Moss", material: "Chenille" }, { id: "ink", name: "Inkwell", material: "Performance weave", inStock: false }]} />,
  "space-fit-check-row": () => <div className={W}><SpaceFitCheckRow item="Corner sofa" size={{ width: 220, depth: 95, height: 85 }} space={{ width: 260, depth: 140, height: 240 }} /><SpaceFitCheckRow item="Bookcase" size={{ width: 118, depth: 30, height: 200 }} space={{ width: 120, depth: 40, height: 205 }} /><SpaceFitCheckRow item="Wardrobe" size={{ width: 200, depth: 60, height: 230 }} space={{ width: 180, depth: 62, height: 240 }} /></div>,
  "room-delivery-slot-row": () => <div className={W}><RoomDeliverySlotRow day="Sat 20 Sep" window="09:00 to 13:00" rooms={["Living room", "Bedroom", "Garage"]} defaultRoom="Living room" /><RoomDeliverySlotRow day="Sat 20 Sep" window="13:00 to 17:00" rooms={["Living room", "Bedroom", "Garage"]} full /></div>,
  "assembly-price-row": () => <div className={W}><AssemblyPriceRow item="Wardrobe, 3 door" price={45} duration="about 90 minutes" defaultSelected /><AssemblyPriceRow item="Bedside table" price={0} /></div>,
  "haul-away-row": () => <div className={W}><HaulAwayRow item="old sofa" fee={25} note="must be empty of cushions" defaultChecked /><HaulAwayRow item="old mattress" fee={0} /></div>,
  "flatpack-box-count-row": () => <div className={W}><FlatpackBoxCountRow product="Wardrobe, 3 door" received={2} boxes={[{ name: "Frame", weight: 38 }, { name: "Doors", weight: 26 }, { name: "Fittings", weight: 4 }]} /><FlatpackBoxCountRow product="Bedside table" received={1} boxes={[{ name: "Table", weight: 9 }]} /></div>,
  "access-note-row": () => <div className={W}><AccessNoteRow place="14 Alder Lane" kind="ground" carry={12} /><AccessNoteRow place="Flat 6, Quay House" kind="stairs" floor={3} carry={30} note="Narrow turn on the second landing" /><AccessNoteRow place="Block C, Mill Court" kind="lift" floor={5} liftSize="110 x 210 cm" /></div>,
  "backorder-eta-row": () => <div className={W}><BackorderEtaRow item="Armchair, moss" state="backordered" eta="Wed 15 Oct" onNotify={() => {}} /><BackorderEtaRow item="Side table, oak" state="inbound" eta="Mon 29 Sep" /><BackorderEtaRow item="Rug, 200 x 300" state="in-stock" /></div>,
  "furniture-returns-window-row": () => <div className={W}><FurnitureReturnsWindowRow item="Dining chair set" by="Fri 10 Oct" daysLeft={21} conditions={["Unassembled", "In the original boxes"]} onStart={() => {}} /><FurnitureReturnsWindowRow item="Floor lamp" by="Mon 29 Sep" daysLeft={3} onStart={() => {}} /><FurnitureReturnsWindowRow item="Coffee table" by="Tue 2 Sep" daysLeft={-9} /></div>,
  "protection-plan-row": () => <ProtectionPlanRow defaultSelected="care3" plans={[{ id: "care3", name: "Care plan", years: 3, price: 79, covers: "Stains and accidental damage, per the plan terms" }, { id: "care5", name: "Care plan plus", years: 5, price: 119, covers: "Adds frame and mechanism repair, per the plan terms" }]} />,
  "showroom-slot-row": () => <div className={W}><ShowroomSlotRow store="Riverside showroom" day="Sun 21 Sep" time="11:00" left={4} onReserve={() => {}} /><ShowroomSlotRow store="Riverside showroom" day="Sun 21 Sep" time="12:00" left={1} onReserve={() => {}} /><ShowroomSlotRow store="Riverside showroom" day="Sun 21 Sep" time="13:00" left={0} /><ShowroomSlotRow store="Riverside showroom" day="Sun 21 Sep" time="14:00" left={3} booked /></div>,
  "missing-part-claim-row": () => <div className={W}><MissingPartClaimRow order="FS-20418" part="Shelf support pins" partNo="P-114" status="shipping" ships="Tue 23 Sep" onOpen={() => {}} /><MissingPartClaimRow order="FS-20377" part="Door handle, left" partNo="H-07" status="checking" /><MissingPartClaimRow order="FS-20290" part="Allen key" status="closed" /></div>,
};
