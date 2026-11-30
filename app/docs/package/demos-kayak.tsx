"use client";

import * as React from "react";
import {
  DamageCheckReturnRow, DryBagRentalRow, GroupWaiverStatusRow, GuideRatioChip, KayakFleetAvailabilityRow, LifejacketFitRow,
  PaddleTourSlotRow, ReturnCountdownTile, RiverLevelNoteRow, ShuttlePickupRow, TideLaunchWindowRow, TourDifficultyChip,
} from "@goatui/react";

export const KAYAK_DEMOS: Record<string, () => React.ReactElement> = {
  "kayak-fleet-availability-row": () => <div className="flex w-full max-w-md flex-col gap-2"><KayakFleetAvailabilityRow boat="Single sea kayak" available={5} total={8} /><KayakFleetAvailabilityRow boat="Double kayak" available={2} total={6} /><KayakFleetAvailabilityRow boat="Stand-up paddleboard" available={0} total={4} /></div>,
  "paddle-tour-slot-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PaddleTourSlotRow tour="Sunrise estuary paddle" departs="06:30" duration="2 h 30 min" spotsLeft={6} onChoose={() => {}} /><PaddleTourSlotRow tour="Gorge half day" departs="09:00" duration="4 h" spotsLeft={2} onChoose={() => {}} /><PaddleTourSlotRow tour="Sunset loop" departs="18:00" duration="2 h" spotsLeft={0} onChoose={() => {}} /></div>,
  "lifejacket-fit-row": () => <div className="flex w-full max-w-md flex-col gap-2"><LifejacketFitRow guest="Maya R." chestCm={92} size="M" defaultFitted /><LifejacketFitRow guest="Tom K." chestCm={108} size="XL" /></div>,
  "river-level-note-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RiverLevelNoteRow river="River Alder, lower section" level="normal" gaugeM={0.82} flow={14} trend="steady" note="Level note from the operator, 07:00" /><RiverLevelNoteRow river="River Alder, gorge" level="high" gaugeM={1.4} flow={38} trend="rising" /></div>,
  "guide-ratio-chip": () => <div className="flex flex-col items-start gap-2"><GuideRatioChip guides={1} guests={6} maxPerGuide={8} /><GuideRatioChip guides={2} guests={18} maxPerGuide={8} /><GuideRatioChip guides={0} guests={4} maxPerGuide={8} /></div>,
  "shuttle-pickup-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ShuttlePickupRow stop="Mill Bridge car park" time="08:15" bus="Bus 2" guests={9} /><ShuttlePickupRow stop="Station forecourt" time="08:40" bus="Bus 2" guests={4} lateMin={8} /></div>,
  "dry-bag-rental-row": () => <div className="flex w-full max-w-md flex-col gap-2"><DryBagRentalRow litres={10} price={5} currency="$" stock={12} defaultQuantity={2} /><DryBagRentalRow litres={20} price={7.5} currency="$" stock={6} /></div>,
  "group-waiver-status-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GroupWaiverStatusRow group="Okafor party" signed={8} total={8} /><GroupWaiverStatusRow group="Birch Street club" signed={5} total={8} pending={["Lena", "Raj", "Sam"]} /><GroupWaiverStatusRow group="Walk-ins" signed={0} total={3} /></div>,
  "tide-launch-window-row": () => <div className="flex w-full max-w-md flex-col gap-2"><TideLaunchWindowRow launch="Saltmarsh slip" start="06:10" end="09:40" heightM={3.2} state="open" /><TideLaunchWindowRow launch="Quay steps" start="10:00" end="11:00" heightM={2.4} state="closing" /><TideLaunchWindowRow launch="Saltmarsh slip" start="13:00" end="16:00" heightM={1.1} state="closed" /></div>,
  "tour-difficulty-chip": () => <div className="flex flex-col items-start gap-2"><TourDifficultyChip level={1} distanceKm={4} /><TourDifficultyChip level={2} distanceKm={9} /><TourDifficultyChip level={4} distanceKm={16} /></div>,
  "return-countdown-tile": () => <div className="flex flex-wrap gap-3"><ReturnCountdownTile dueBack="16:30" minutesLeft={42} /><ReturnCountdownTile dueBack="16:30" minutesLeft={9} /><ReturnCountdownTile dueBack="16:30" minutesLeft={-12} /></div>,
  "damage-check-return-row": () => <div className="flex w-full max-w-md flex-col gap-2"><DamageCheckReturnRow item="Kayak 4" state="none" onAddNote={() => {}} /><DamageCheckReturnRow item="Paddle pair 7" state="minor" note="Scratch on one blade" /><DamageCheckReturnRow item="Kayak 9" state="review" note="Hull crack near the bow" onAddNote={() => {}} /></div>,
};
