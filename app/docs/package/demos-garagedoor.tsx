"use client";

import * as React from "react";
import {
  GaragedoorOpeningRow, GaragedoorHeadroomRow, GaragedoorPanelsRow, GaragedoorSpringsRow, GaragedoorInsulationRow, GaragedoorFinishesRow, GaragedoorOpenersRow, GaragedoorRemotesRow, GaragedoorSensorsRow, GaragedoorFittingRow, GaragedoorWeightRow, GaragedoorCoverRow,
} from "@goatui/react";

export const GARAGEDOOR_DEMOS: Record<string, () => React.ReactElement> = {
  "garagedoor-opening-row": () => <GaragedoorOpeningRow width={240} height={210} />,
  "garagedoor-headroom-row": () => <GaragedoorHeadroomRow have={32} need={30} />,
  "garagedoor-panels-row": () => <GaragedoorPanelsRow panels={[{ id: "a", glazed: true }, { id: "b", glazed: false }, { id: "c", glazed: true }, { id: "d", glazed: false }]} />,
  "garagedoor-springs-row": () => <GaragedoorSpringsRow springs={[{ id: "a", label: "Left", cycles: 10000 }, { id: "b", label: "Right", cycles: 15000 }]} />,
  "garagedoor-insulation-row": () => <GaragedoorInsulationRow mm={40} rValue={12} />,
  "garagedoor-finishes-row": () => <GaragedoorFinishesRow finishes={[{ id: "a", label: "Oak" }, { id: "b", label: "Slate" }, { id: "c", label: "Cream" }, { id: "d", label: "Black" }]} picked="a" />,
  "garagedoor-openers-row": () => <GaragedoorOpenersRow openers={[{ id: "a", label: "Lite", newtons: 650 }, { id: "b", label: "Core", newtons: 800 }, { id: "c", label: "Max", newtons: 1000 }]} />,
  "garagedoor-remotes-row": () => <GaragedoorRemotesRow paired={2} total={4} />,
  "garagedoor-sensors-row": () => <GaragedoorSensorsRow sensors={[{ id: "a", label: "Left eye", fitted: true }, { id: "b", label: "Right eye", fitted: false }]} />,
  "garagedoor-fitting-row": () => <GaragedoorFittingRow booked={2} days={3} />,
  "garagedoor-weight-row": () => <GaragedoorWeightRow kg={62} rated={80} />,
  "garagedoor-cover-row": () => <GaragedoorCoverRow parts={5} labour={2} />,
};
