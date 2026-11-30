"use client";

import * as React from "react";
import {
  DaycampPackRow, DaycampYardRow, DaycampShotsRow, DaycampRestRow, DaycampFeeRow, DaycampBowlRow, DaycampGearRow, DaycampGateRow, DaycampLateRow, DaycampRoamRow, DaycampPassRow, DaycampSpotRow,
} from "@goatui/react";

export const DAYCAMP_DEMOS: Record<string, () => React.ReactElement> = {
  "daycamp-pack-row": () => <DaycampPackRow dogs={12} handlers={2} perHandler={8} />,
  "daycamp-yard-row": () => <DaycampYardRow yards={[{ id: "a", label: "Back yard", dogs: 9, capacity: 10 }, { id: "b", label: "Side run", dogs: 4, capacity: 6 }]} />,
  "daycamp-shots-row": () => <DaycampShotsRow records={[{ id: "a", label: "Rabies", daysLeft: 120 }, { id: "b", label: "Kennel cough", daysLeft: 14 }, { id: "c", label: "Distemper", daysLeft: -3 }]} />,
  "daycamp-rest-row": () => <DaycampRestRow used={5} total={8} />,
  "daycamp-fee-row": () => <DaycampFeeRow days={3} rate={32} addOns={[8]} />,
  "daycamp-bowl-row": () => <DaycampBowlRow cups={1.5} meals={2} />,
  "daycamp-gear-row": () => <DaycampGearRow items={["Leash", "Bowl", "Blanket", "Meal bag"]} packed={["Bowl", "Blanket", "Meal bag"]} />,
  "daycamp-gate-row": () => <DaycampGateRow arrivedMin={490} opensMin={450} closesMin={540} />,
  "daycamp-late-row": () => <DaycampLateRow lateMin={25} blockMin={15} fee={5} />,
  "daycamp-roam-row": () => <DaycampRoamRow stints={[{ id: "a", label: "Play", min: 90 }, { id: "b", label: "Walk", min: 30 }, { id: "c", label: "Rest", min: 60 }]} />,
  "daycamp-pass-row": () => <DaycampPassRow used={6} total={10} />,
  "daycamp-spot-row": () => <DaycampSpotRow cap={24} days={[{ id: "a", label: "Mon", booked: 14 }, { id: "b", label: "Tue", booked: 18 }, { id: "c", label: "Wed", booked: 24 }, { id: "d", label: "Thu", booked: 20 }, { id: "e", label: "Fri", booked: 11 }]} />,
};
