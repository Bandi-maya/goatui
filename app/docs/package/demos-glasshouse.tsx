"use client";

import * as React from "react";
import {
  GlasshouseGraftsRow, GlasshousePollinationsRow, GlasshouseDeadheadsRow, GlasshouseTieInsRow, GlasshousePinchoutsRow, GlasshouseHumidityRow, GlasshouseClochesRow, GlasshouseCanesRow, GlasshouseTwinesRow, GlasshouseDibbersRow, GlasshousePrunersRow, GlasshouseThermometersRow,
} from "@goatui/react";

export const GLASSHOUSE_DEMOS: Record<string, () => React.ReactElement> = {
  "glasshouse-grafts-row": () => <GlasshouseGraftsRow grafted={2} grafts={5} />,
  "glasshouse-pollinations-row": () => <GlasshousePollinationsRow pollinated={3} pollinations={6} />,
  "glasshouse-deadheads-row": () => <GlasshouseDeadheadsRow deadheaded={3} deadheads={7} />,
  "glasshouse-tie-ins-row": () => <GlasshouseTieInsRow tied={4} tieIns={9} />,
  "glasshouse-pinchouts-row": () => <GlasshousePinchoutsRow pinched={2} pinchouts={8} />,
  "glasshouse-humidity-row": () => <GlasshouseHumidityRow checked={5} readings={8} />,
  "glasshouse-cloches-row": () => <GlasshouseClochesRow cloches={[{ id: "a", label: "Bell", stock: 4 }, { id: "b", label: "Tunnel", stock: 3 }, { id: "c", label: "Lantern", stock: 2 }]} />,
  "glasshouse-canes-row": () => <GlasshouseCanesRow canes={[{ id: "a", cm: 90, stock: 6 }, { id: "b", cm: 120, stock: 5 }, { id: "c", cm: 180, stock: 3 }]} />,
  "glasshouse-twines-row": () => <GlasshouseTwinesRow twines={[{ id: "a", label: "Jute", balls: 5 }, { id: "b", label: "Sisal", balls: 3 }, { id: "c", label: "Raffia", balls: 2 }]} />,
  "glasshouse-dibbers-row": () => <GlasshouseDibbersRow dibbers={[{ id: "a", label: "Ash", stock: 3 }, { id: "b", label: "Beech", stock: 2 }, { id: "c", label: "Steel", stock: 1 }]} />,
  "glasshouse-pruners-row": () => <GlasshousePrunersRow pruners={[{ id: "a", label: "Bypass", stock: 3 }, { id: "b", label: "Anvil", stock: 2 }, { id: "c", label: "Snips", stock: 1 }]} />,
  "glasshouse-thermometers-row": () => <GlasshouseThermometersRow thermometers={[{ id: "a", label: "Max-min", stock: 4 }, { id: "b", label: "Soil", stock: 2 }, { id: "c", label: "Dial", stock: 1 }]} />,
};
