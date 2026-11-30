"use client";

import * as React from "react";
import {
  BookplateImpressionsRow, BookplateEtchingsRow, BookplateEmbossingsRow, BookplatePullsRow, BookplateAlignmentsRow, BookplateMaskingsRow, BookplateBrayersRow, BookplateQuoinsRow, BookplateGalleysRow, BookplateBurinsRow, BookplateFrisketsRow, BookplateTympansRow,
} from "@goatui/react";

export const BOOKPLATE_DEMOS: Record<string, () => React.ReactElement> = {
  "bookplate-impressions-row": () => <BookplateImpressionsRow printed={12} impressions={40} />,
  "bookplate-etchings-row": () => <BookplateEtchingsRow etched={1} plates={3} />,
  "bookplate-embossings-row": () => <BookplateEmbossingsRow embossed={4} sheets={12} />,
  "bookplate-pulls-row": () => <BookplatePullsRow pulled={3} pulls={8} />,
  "bookplate-alignments-row": () => <BookplateAlignmentsRow checked={2} alignments={6} />,
  "bookplate-maskings-row": () => <BookplateMaskingsRow cut={3} masks={6} />,
  "bookplate-brayers-row": () => <BookplateBrayersRow brayers={[{ id: "a", label: "Gelatin", stock: 4 }, { id: "b", label: "Rubber", stock: 2 }, { id: "c", label: "Composition", stock: 1 }]} />,
  "bookplate-quoins-row": () => <BookplateQuoinsRow quoins={[{ id: "a", mm: 9, stock: 6 }, { id: "b", mm: 12, stock: 4 }, { id: "c", mm: 18, stock: 2 }]} />,
  "bookplate-galleys-row": () => <BookplateGalleysRow galleys={[{ id: "a", label: "Steel", stock: 5 }, { id: "b", label: "Brass", stock: 2 }, { id: "c", label: "Wood", stock: 1 }]} />,
  "bookplate-burins-row": () => <BookplateBurinsRow burins={[{ id: "a", label: "Lozenge", stock: 3 }, { id: "b", label: "Square", stock: 2 }, { id: "c", label: "Round", stock: 1 }]} />,
  "bookplate-friskets-row": () => <BookplateFrisketsRow friskets={[{ id: "a", label: "Paper", stock: 3 }, { id: "b", label: "Vellum", stock: 2 }]} />,
  "bookplate-tympans-row": () => <BookplateTympansRow tympans={[{ id: "a", label: "Vellum", stock: 4 }, { id: "b", label: "Linen", stock: 3 }, { id: "c", label: "Board", stock: 2 }]} />,
};
