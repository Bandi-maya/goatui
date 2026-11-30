"use client";

import * as React from "react";
import {
  LockkeeperPoundsRow, LockkeeperGatesRow, LockkeeperSluicesRow, LockkeeperBollardsRow, LockkeeperWindlassesRow, LockkeeperLanternsRow, LockkeeperCraftRow, LockkeeperDraughtsRow, LockkeeperTowpathRow, LockkeeperSightingsRow, LockkeeperBridgesRow, LockkeeperPassagesRow,
} from "@goatui/react";

export const LOCKKEEPER_DEMOS: Record<string, () => React.ReactElement> = {
  "lockkeeper-pounds-row": () => <LockkeeperPoundsRow atlevel={3} pounds={5} />,
  "lockkeeper-gates-row": () => <LockkeeperGatesRow closed={3} gates={4} />,
  "lockkeeper-sluices-row": () => <LockkeeperSluicesRow drawn={2} paddles={4} />,
  "lockkeeper-bollards-row": () => <LockkeeperBollardsRow inuse={4} bollards={6} />,
  "lockkeeper-windlasses-row": () => <LockkeeperWindlassesRow out={2} windlasses={5} />,
  "lockkeeper-lanterns-row": () => <LockkeeperLanternsRow lit={5} lamps={8} />,
  "lockkeeper-craft-row": () => <LockkeeperCraftRow types={[{ id: "a", label: "Narrowboat", boats: 9 }, { id: "b", label: "Cruiser", boats: 5 }, { id: "c", label: "Canoe", boats: 4 }]} />,
  "lockkeeper-draughts-row": () => <LockkeeperDraughtsRow bands={[{ id: "a", cm: 30, boats: 4 }, { id: "b", cm: 60, boats: 7 }, { id: "c", cm: 90, boats: 3 }]} />,
  "lockkeeper-towpath-row": () => <LockkeeperTowpathRow surfaces={[{ id: "a", label: "Gravel", sections: 6 }, { id: "b", label: "Grass", sections: 4 }, { id: "c", label: "Paved", sections: 2 }]} />,
  "lockkeeper-sightings-row": () => <LockkeeperSightingsRow species={[{ id: "a", label: "Heron", seen: 5 }, { id: "b", label: "Coot", seen: 3 }, { id: "c", label: "Otter", seen: 1 }]} />,
  "lockkeeper-bridges-row": () => <LockkeeperBridgesRow heights={[{ id: "a", m: 2.1, bridges: 3 }, { id: "b", m: 2.5, bridges: 2 }, { id: "c", m: 2.8, bridges: 1 }]} />,
  "lockkeeper-passages-row": () => <LockkeeperPassagesRow hours={[{ id: "a", label: "9:00", boats: 4 }, { id: "b", label: "10:00", boats: 8 }, { id: "c", label: "11:00", boats: 10 }]} />,
};
