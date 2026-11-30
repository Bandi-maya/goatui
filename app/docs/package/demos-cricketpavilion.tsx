"use client";

import * as React from "react";
import {
  CricketpavilionOversRow, CricketpavilionWicketsRow, CricketpavilionPartnershipRow, CricketpavilionExtrasRow, CricketpavilionBoundariesRow, CricketpavilionTeasRow, CricketpavilionOfficialsRow, CricketpavilionTossRow, CricketpavilionGroundworkRow, CricketpavilionDeliveriesRow, CricketpavilionChaseRow, CricketpavilionDelayRow,
} from "@goatui/react";

export const CRICKETPAVILION_DEMOS: Record<string, () => React.ReactElement> = {
  "cricketpavilion-overs-row": () => <CricketpavilionOversRow overs={14} balls={3} limit={20} />,
  "cricketpavilion-wickets-row": () => <CricketpavilionWicketsRow down={3} />,
  "cricketpavilion-partnership-row": () => <CricketpavilionPartnershipRow first="Ali" second="Ben" runs={42} balls={38} />,
  "cricketpavilion-extras-row": () => <CricketpavilionExtrasRow wides={4} noBalls={1} byes={3} legByes={1} />,
  "cricketpavilion-boundaries-row": () => <CricketpavilionBoundariesRow fours={12} sixes={3} />,
  "cricketpavilion-teas-row": () => <CricketpavilionTeasRow ready={22} expected={26} />,
  "cricketpavilion-officials-row": () => <CricketpavilionOfficialsRow officials={[{ id: "a", label: "Mr Rao", role: "umpire", here: true }, { id: "b", label: "Ms Dutt", role: "umpire", here: true }, { id: "c", label: "Tom", role: "scorer", here: true }, { id: "d", label: "Isha", role: "scorer", here: false }]} />,
  "cricketpavilion-toss-row": () => <CricketpavilionTossRow winner="Village" choice="bat" />,
  "cricketpavilion-groundwork-row": () => <CricketpavilionGroundworkRow steps={[{ id: "a", label: "Mow", done: true }, { id: "b", label: "Roll", done: true }, { id: "c", label: "Line markings", done: false }, { id: "d", label: "Boundary rope", done: false }]} />,
  "cricketpavilion-deliveries-row": () => <CricketpavilionDeliveriesRow balls={[{ id: "a", label: ".", runs: 0 }, { id: "b", label: "1", runs: 1 }, { id: "c", label: "4", runs: 4 }, { id: "d", label: "W", runs: 0, wicket: true }, { id: "e", label: "2", runs: 2 }]} />,
  "cricketpavilion-chase-row": () => <CricketpavilionChaseRow target={168} scored={114} ballsLeft={36} />,
  "cricketpavilion-delay-row": () => <CricketpavilionDelayRow stopped minutesLost={25} />,
};
