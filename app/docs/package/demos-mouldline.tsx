"use client";

import * as React from "react";
import {
  MouldlineFitRow, MouldlineCutRow, MouldlineCornerRow, MouldlineSquareRow, MouldlineHookRow, MouldlineOffcutRow, MouldlineGlassRow, MouldlineMatRow, MouldlineWeekRow, MouldlineGapRow, MouldlineProfileRow, MouldlineRushRow,
} from "@goatui/react";

export const MOULDLINE_DEMOS: Record<string, () => React.ReactElement> = {
  "mouldline-fit-row": () => <MouldlineFitRow artW={30} artH={40} matCm={5} faceCm={3} />,
  "mouldline-cut-row": () => <MouldlineCutRow outerW={46} outerH={56} faceCm={3} stickM={1} />,
  "mouldline-corner-row": () => <MouldlineCornerRow gaps={[0.2, 0.8, 0.3, 0.1]} limitMm={0.5} />,
  "mouldline-square-row": () => <MouldlineSquareRow diagA={62.4} diagB={62.7} tolMm={2} />,
  "mouldline-hook-row": () => <MouldlineHookRow weightKg={4.2} ratedKg={5} />,
  "mouldline-offcut-row": () => <MouldlineOffcutRow needs={[55, 30, 70, 20]} offcuts={[62, 35, 25]} />,
  "mouldline-glass-row": () => <MouldlineGlassRow widthCm={45} heightCm={55} rate={124} />,
  "mouldline-mat-row": () => <MouldlineMatRow top={5} side={5} bottom={6} />,
  "mouldline-week-row": () => <MouldlineWeekRow cap={5} days={[{ id: "a", label: "Mon", jobs: 2 }, { id: "b", label: "Tue", jobs: 3 }, { id: "c", label: "Wed", jobs: 6 }, { id: "d", label: "Thu", jobs: 4 }, { id: "e", label: "Fri", jobs: 1 }]} />,
  "mouldline-gap-row": () => <MouldlineGapRow gaps={[5, 6, 8]} target={6} />,
  "mouldline-profile-row": () => <MouldlineProfileRow defaultSelected="a" profiles={[{ id: "a", name: "Walnut", widthMm: 30, depthMm: 22, price: 14 }, { id: "b", name: "Slim oak", widthMm: 18, depthMm: 15, price: 9 }, { id: "c", name: "Deep box", widthMm: 45, depthMm: 35, price: 22 }]} />,
  "mouldline-rush-row": () => <MouldlineRushRow daysLeft={2} leadDays={5} fee={20} />,
};
