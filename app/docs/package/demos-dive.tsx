"use client";

import * as React from "react";
import {
  DiveSiteRow, DiveCertRow, DiveGearRow, DiveBoatRow, DiveTankRow, DiveLogRow, DiveConditionsRow, DiveGuideRow, DiveMedicalRow, DivePriceRow, DivePhotoRow, DiveReportRow,
} from "@goatui/react";

export const DIVE_DEMOS: Record<string, () => React.ReactElement> = {
  "dive-site-row": () => <DiveSiteRow site="Coral wall, north point" depth={18} certDepth={30} note="Wall dive with a gentle current" />,
  "dive-cert-row": () => <DiveCertRow defaultSelected="ow" lastDive="3 months ago" levels={[{ id: "snk", name: "Snorkel only", agency: "No certification needed" }, { id: "ow", name: "Open Water", agency: "Fictional Dive Federation" }, { id: "adv", name: "Advanced", agency: "Fictional Dive Federation" }]} />,
  "dive-gear-row": () => <DiveGearRow items={[{ id: "suit", name: "Wetsuit", sizes: ["S", "M", "L", "XL"], fee: 12, hired: true, size: "M" }, { id: "fins", name: "Fins", sizes: ["36-39", "40-43", "44-47"], fee: 6 }, { id: "mask", name: "Mask and snorkel", sizes: ["One size"], fee: 0 }]} />,
  "dive-boat-row": () => <DiveBoatRow boat="Blue Tern" departs="08:30" dock="Pier 3, harbour side" briefing="07:30" briefingPlace="Dive shop, upstairs room" defaultNoted />,
  "dive-tank-row": () => <DiveTankRow defaultTank="air12" defaultWeight={6} tanks={[{ id: "air12", name: "Air, 12 litre", fee: 0, note: "Steel" }, { id: "nx", name: "Enriched air, 12 litre", fee: 9, note: "Steel" }]} />,
  "dive-log-row": () => <DiveLogRow before={24} entries={[{ id: "a", date: "12 Oct", site: "Coral wall", depth: 18, minutes: 44, signed: true }, { id: "b", date: "13 Oct", site: "Wreck garden", depth: 24, minutes: 38 }]} />,
  "dive-conditions-row": () => <DiveConditionsRow visibility={14} call="limited" report="Calm surface, light current" reason="Wreck site swapped for the reef, set by the operator" />,
  "dive-guide-row": () => <DiveGuideRow divers={7} guides={1} maxPerGuide={6} />,
  "dive-medical-row": () => <DiveMedicalRow status="in-progress" done={3} total={5} note="The operator reviews it within 2 working days" />,
  "dive-price-row": () => <DivePriceRow lines={[{ label: "Two boat dives", amount: 96 }, { label: "Gear hire", amount: 18 }]} deposit={30} depositPaid={false} balanceDue="Pay on the boat" />,
  "dive-photo-row": () => <DivePhotoRow defaultSelected="p30" packages={[{ id: "none", name: "No photos", includes: "Keep your own camera", price: 0 }, { id: "p30", name: "30 photos", includes: "30 edited photos, link in 3 days", price: 25 }, { id: "vid", name: "Photos and video", includes: "30 photos and a 3 minute clip", price: 45 }]} />,
  "dive-report-row": () => <DiveReportRow trip="Reef and wreck day" date="13 Oct" summary="Turtle at the first stop, two lionfish at the wreck." stops={[{ id: "a", site: "Coral wall", depth: 18, minutes: 44, visibility: 14 }, { id: "b", site: "Wreck garden", depth: 24, minutes: 38, visibility: 11 }]} />,
};
