"use client";

import * as React from "react";
import {
  PawprintSlotsRow, PawprintSizesRow, PawprintCoatsRow, PawprintBladesRow, PawprintCagesRow, PawprintPickupsRow, PawprintStampsRow, PawprintShampoosRow, PawprintNailsRow, PawprintBowsRow, PawprintMenuRow, PawprintStagesRow,
} from "@goatui/react";

export const PAWPRINT_DEMOS: Record<string, () => React.ReactElement> = {
  "pawprint-slots-row": () => <PawprintSlotsRow booked={6} slots={10} />,
  "pawprint-sizes-row": () => <PawprintSizesRow sizes={[{ id: "a", label: "Small", pets: 6 }, { id: "b", label: "Medium", pets: 5 }, { id: "c", label: "Large", pets: 3 }]} />,
  "pawprint-coats-row": () => <PawprintCoatsRow coats={[{ id: "a", label: "Curly", pets: 6 }, { id: "b", label: "Short", pets: 4 }, { id: "c", label: "Long", pets: 2 }]} />,
  "pawprint-blades-row": () => <PawprintBladesRow sizes={[{ id: "a", label: "#10", blades: 5 }, { id: "b", label: "#7F", blades: 4 }, { id: "c", label: "#4F", blades: 3 }]} />,
  "pawprint-cages-row": () => <PawprintCagesRow inUse={3} cages={8} />,
  "pawprint-pickups-row": () => <PawprintPickupsRow pickups={[{ id: "a", label: "Biscuit", time: "16:10" }, { id: "b", label: "Pepper", time: "16:25" }, { id: "c", label: "Moss", time: "16:40" }]} />,
  "pawprint-stamps-row": () => <PawprintStampsRow stamps={7} card={10} />,
  "pawprint-shampoos-row": () => <PawprintShampoosRow kinds={[{ id: "a", label: "Oatmeal", bottles: 6 }, { id: "b", label: "Plain", bottles: 5 }, { id: "c", label: "Tea tree", bottles: 3 }]} />,
  "pawprint-nails-row": () => <PawprintNailsRow done={4} booked={9} />,
  "pawprint-bows-row": () => <PawprintBowsRow styles={[{ id: "a", label: "Bandana", pieces: 9 }, { id: "b", label: "Bow", pieces: 7 }, { id: "c", label: "Tie", pieces: 4 }]} />,
  "pawprint-menu-row": () => <PawprintMenuRow services={[{ id: "a", label: "Bath", booked: 4 }, { id: "b", label: "Trim", booked: 3 }, { id: "c", label: "Full", booked: 2 }]} />,
  "pawprint-stages-row": () => <PawprintStagesRow bath={2} drying={3} finishing={1} />,
};
