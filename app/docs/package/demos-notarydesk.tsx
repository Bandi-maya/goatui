"use client";

import * as React from "react";
import {
  NotarydeskPagesRow, NotarydeskSlotRow, NotarydeskIdsRow, NotarydeskDocsRow, NotarydeskSealRow, NotarydeskFeeRow, NotarydeskWitnessRow, NotarydeskCommissionRow, NotarydeskSignersRow, NotarydeskJournalRow, NotarydeskLastRow, NotarydeskCopiesRow,
} from "@goatui/react";

export const NOTARYDESK_DEMOS: Record<string, () => React.ReactElement> = {
  "notarydesk-pages-row": () => <NotarydeskPagesRow signed={14} pages={20} />,
  "notarydesk-slot-row": () => <NotarydeskSlotRow minutes={8} slotMin={15} />,
  "notarydesk-ids-row": () => <NotarydeskIdsRow items={[{ id: "a", label: "Photo ID", seen: true }, { id: "b", label: "Second ID", seen: true }, { id: "c", label: "Proof of address", seen: false }]} />,
  "notarydesk-docs-row": () => <NotarydeskDocsRow kinds={[{ id: "a", label: "Deed", count: 2 }, { id: "b", label: "Affidavit", count: 3 }]} />,
  "notarydesk-seal-row": () => <NotarydeskSealRow sealed={3} docs={4} />,
  "notarydesk-fee-row": () => <NotarydeskFeeRow fee={10} acts={2} extras={[{ id: "a", label: "Copy", price: 2, qty: 2 }]} />,
  "notarydesk-witness-row": () => <NotarydeskWitnessRow present={1} required={2} />,
  "notarydesk-commission-row": () => <NotarydeskCommissionRow daysLeft={120} termDays={365} />,
  "notarydesk-signers-row": () => <NotarydeskSignersRow waiting={3} minEach={2} />,
  "notarydesk-journal-row": () => <NotarydeskJournalRow logged={3} acts={4} />,
  "notarydesk-last-row": () => <NotarydeskLastRow lastMin={990} nowMin={945} />,
  "notarydesk-copies-row": () => <NotarydeskCopiesRow made={2} asked={3} />,
};
