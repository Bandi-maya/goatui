"use client";

import * as React from "react";
import {
  PhotoboothRollsRow, PhotoboothBackdropsRow, PhotoboothPropsRow, PhotoboothHoursRow, PhotoboothShotsRow, PhotoboothSelftestRow, PhotoboothLayoutRow, PhotoboothGuestbookRow, PhotoboothCardRow, PhotoboothScuffsRow, PhotoboothPairingRow, PhotoboothBaysRow,
} from "@goatui/react";

export const PHOTOBOOTH_DEMOS: Record<string, () => React.ReactElement> = {
  "photobooth-rolls-row": () => <PhotoboothRollsRow left={220} roll={400} />,
  "photobooth-backdrops-row": () => <PhotoboothBackdropsRow backdrops={[{ id: "a", label: "Gold", loaded: true }, { id: "b", label: "Foil", loaded: true }, { id: "c", label: "Floral", loaded: true }, { id: "d", label: "Plain", loaded: false }]} />,
  "photobooth-props-row": () => <PhotoboothPropsRow boxes={[{ id: "a", label: "Hats", items: 18, packed: true }, { id: "b", label: "Signs", items: 14, packed: true }, { id: "c", label: "Boards", items: 9, packed: false }]} />,
  "photobooth-hours-row": () => <PhotoboothHoursRow used={3} booked={4} />,
  "photobooth-shots-row": () => <PhotoboothShotsRow hours={[{ id: "a", label: "19:00", shots: 18 }, { id: "b", label: "20:00", shots: 46 }, { id: "c", label: "21:00", shots: 33 }, { id: "d", label: "22:00", shots: 15 }]} />,
  "photobooth-selftest-row": () => <PhotoboothSelftestRow checks={[{ id: "a", label: "Lens", pass: true }, { id: "b", label: "Flash", pass: true }, { id: "c", label: "Printer", pass: true }, { id: "d", label: "Screen", pass: true }, { id: "e", label: "Wi-Fi", pass: false }]} />,
  "photobooth-layout-row": () => <PhotoboothLayoutRow rows={4} columns={1} />,
  "photobooth-guestbook-row": () => <PhotoboothGuestbookRow filled={38} pages={60} />,
  "photobooth-card-row": () => <PhotoboothCardRow used={48} total={128} />,
  "photobooth-scuffs-row": () => <PhotoboothScuffsRow units={[{ id: "a", label: "Booth 1", marks: 2 }, { id: "b", label: "Booth 2", marks: 0 }, { id: "c", label: "Booth 3", marks: 1 }]} />,
  "photobooth-pairing-row": () => <PhotoboothPairingRow tablets={[{ id: "a", label: "Tab 1", linked: true }, { id: "b", label: "Tab 2", linked: true }, { id: "c", label: "Tab 3", linked: false }]} />,
  "photobooth-bays-row": () => <PhotoboothBaysRow bays={[{ id: "a", label: "A1", state: "full" }, { id: "b", label: "A2", state: "full" }, { id: "c", label: "A3", state: "empty" }, { id: "d", label: "B1", state: "full" }, { id: "e", label: "B2", state: "empty" }, { id: "f", label: "B3", state: "reserved" }]} />,
};
