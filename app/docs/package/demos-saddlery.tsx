"use client";

import * as React from "react";
import {
  SaddleryTreesRow, SaddleryTrialsRow, SaddleryGirthsRow, SaddleryStirrupsRow, SaddleryBridlesRow, SaddleryHidesRow, SaddleryBenchesRow, SaddleryHardwareRow, SaddleryConsignmentRow, SaddleryPunchRow, SaddleryDisciplinesRow, SaddleryCasesRow,
} from "@goatui/react";

export const SADDLERY_DEMOS: Record<string, () => React.ReactElement> = {
  "saddlery-trees-row": () => <SaddleryTreesRow widths={[{ id: "a", label: "Narrow", count: 3 }, { id: "b", label: "Medium", count: 8 }, { id: "c", label: "Wide", count: 4 }]} />,
  "saddlery-trials-row": () => <SaddleryTrialsRow trials={[{ id: "a", label: "Saddle 1", day: 3, limit: 7 }, { id: "b", label: "Saddle 2", day: 6, limit: 7 }, { id: "c", label: "Saddle 3", day: 9, limit: 7 }]} />,
  "saddlery-girths-row": () => <SaddleryGirthsRow girths={[{ id: "a", label: "40 in", count: 2 }, { id: "b", label: "44 in", count: 5 }, { id: "c", label: "48 in", count: 0 }, { id: "d", label: "52 in", count: 1 }]} />,
  "saddlery-stirrups-row": () => <SaddleryStirrupsRow types={[{ id: "a", label: "Safety", pairs: 4 }, { id: "b", label: "Plain", pairs: 5 }, { id: "c", label: "Wide", pairs: 2 }]} />,
  "saddlery-bridles-row": () => <SaddleryBridlesRow sizes={[{ id: "a", label: "Pony", stock: 2, ordered: 1 }, { id: "b", label: "Cob", stock: 4, ordered: 0 }, { id: "c", label: "Full", stock: 3, ordered: 3 }]} />,
  "saddlery-hides-row": () => <SaddleryHidesRow finishes={[{ id: "a", label: "Havana", hides: 5 }, { id: "b", label: "Black", hides: 4 }, { id: "c", label: "Oak", hides: 2 }]} />,
  "saddlery-benches-row": () => <SaddleryBenchesRow slots={[{ id: "a", label: "9 am", booked: true }, { id: "b", label: "11 am", booked: true }, { id: "c", label: "1 pm", booked: false }, { id: "d", label: "3 pm", booked: true }, { id: "e", label: "5 pm", booked: false }]} />,
  "saddlery-hardware-row": () => <SaddleryHardwareRow finishes={[{ id: "a", label: "Brass", units: 40 }, { id: "b", label: "Nickel", units: 18 }, { id: "c", label: "Black", units: 0 }]} />,
  "saddlery-consignment-row": () => <SaddleryConsignmentRow listed={6} sold={3} collected={2} />,
  "saddlery-punch-row": () => <SaddleryPunchRow holes={9} set={4} />,
  "saddlery-disciplines-row": () => <SaddleryDisciplinesRow disciplines={[{ id: "a", label: "Dressage", saddles: 9 }, { id: "b", label: "Jumping", saddles: 6 }, { id: "c", label: "General", saddles: 3 }]} />,
  "saddlery-cases-row": () => <SaddleryCasesRow cases={[{ id: "a", label: "Window", dressed: true }, { id: "b", label: "Door", dressed: true }, { id: "c", label: "Wall", dressed: false }, { id: "d", label: "Counter", dressed: false }]} />,
};
