"use client";

import * as React from "react";
import {
  TollhouseClassesRow, TollhouseTallyRow, TollhouseLedgerRow, TollhouseRoundsRow, TollhouseLampsRow, TollhousePlanksRow, TollhouseTokensRow, TollhouseHooksRow, TollhouseNoticesRow, TollhouseBagsRow, TollhouseClosuresRow, TollhouseLimitsRow,
} from "@goatui/react";

export const TOLLHOUSE_DEMOS: Record<string, () => React.ReactElement> = {
  "tollhouse-classes-row": () => <TollhouseClassesRow classes={[{ id: "a", label: "Cars", vehicles: 24 }, { id: "b", label: "Vans", vehicles: 11 }, { id: "c", label: "Carts", vehicles: 5 }]} />,
  "tollhouse-tally-row": () => <TollhouseTallyRow crossings={17} />,
  "tollhouse-ledger-row": () => <TollhouseLedgerRow written={12} lines={20} />,
  "tollhouse-rounds-row": () => <TollhouseRoundsRow done={3} planned={5} />,
  "tollhouse-lamps-row": () => <TollhouseLampsRow lit={5} lamps={6} />,
  "tollhouse-planks-row": () => <TollhousePlanksRow replaced={8} planks={30} />,
  "tollhouse-tokens-row": () => <TollhouseTokensRow kinds={[{ id: "a", label: "Brass", tokens: 30 }, { id: "b", label: "Tin", tokens: 20 }, { id: "c", label: "Lead", tokens: 10 }]} />,
  "tollhouse-hooks-row": () => <TollhouseHooksRow used={4} hooks={6} />,
  "tollhouse-notices-row": () => <TollhouseNoticesRow kinds={[{ id: "a", label: "Weight", notices: 3 }, { id: "b", label: "Hours", notices: 2 }, { id: "c", label: "Lost", notices: 2 }]} />,
  "tollhouse-bags-row": () => <TollhouseBagsRow banked={3} counted={5} />,
  "tollhouse-closures-row": () => <TollhouseClosuresRow closures={[{ id: "a", label: "Repairs", day: "3 May" }, { id: "b", label: "Flood check", day: "19 Jun" }]} />,
  "tollhouse-limits-row": () => <TollhouseLimitsRow tonnes={7.5} height={3.2} width={2.4} />,
};
