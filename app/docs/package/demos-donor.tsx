"use client";

import * as React from "react";
import {
  BloodGroupChip, DonationIntervalChip, DonationSlotRow, DonorMilestoneTile, DriveQueueTile, EligibilityChecklistRow, HaemoglobinReadingTile,
  PostDonationRestRow, ScreeningResultRow, ThankYouCertificateRow, UrgentNeedAlertRow, VolunteerShiftRow,
} from "@goatui/react";

export const DONOR_DEMOS: Record<string, () => React.ReactElement> = {
  "donation-slot-row": () => { const [s, setS] = React.useState<"open" | "booked">("open"); return <div className="flex w-full max-w-md flex-col gap-2"><DonationSlotRow time="10:00 am" site="Riverside Community Hall" bedsLeft={3} state={s} onBook={() => setS("booked")} onCancel={() => setS("open")} /><DonationSlotRow time="10:30 am" site="Riverside Community Hall" bedsLeft={1} state="open" /><DonationSlotRow time="11:00 am" site="Riverside Community Hall" bedsLeft={0} state="full" /></div>; },
  "eligibility-checklist-row": () => <EligibilityChecklistRow defaultChecked={["well", "id"]} items={[{ id: "well", label: "I feel well today" }, { id: "id", label: "I have photo ID with me" }, { id: "meal", label: "I have eaten in the last four hours" }, { id: "water", label: "I have had plenty to drink" }, { id: "rules", label: "I have read the donor information leaflet" }]} />,
  "haemoglobin-reading-tile": () => <div className="flex flex-wrap gap-3"><HaemoglobinReadingTile value={14.1} min={12.5} max={17} /><HaemoglobinReadingTile value={11.8} min={12.5} max={17} /></div>,
  "donation-interval-chip": () => <div className="flex flex-col items-start gap-2"><DonationIntervalChip daysSince={140} minDays={112} /><DonationIntervalChip daysSince={96} minDays={112} /><DonationIntervalChip daysSince={111} minDays={112} /></div>,
  "blood-group-chip": () => <div className="flex flex-wrap items-center gap-2"><BloodGroupChip type="O" positive={false} /><BloodGroupChip type="A" positive /><BloodGroupChip type="AB" positive={false} /></div>,
  "drive-queue-tile": () => <div className="flex flex-wrap gap-3"><DriveQueueTile location="Riverside Community Hall" hours="Open until 6:00 pm" waiting={3} waitMinutes={10} /><DriveQueueTile location="Market Square van" hours="Open until 4:00 pm" waiting={9} waitMinutes={28} /><DriveQueueTile location="Central Library" hours="Open until 7:00 pm" waiting={22} waitMinutes={55} /></div>,
  "post-donation-rest-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PostDonationRestRow minutesLeft={8} totalMinutes={15} /><PostDonationRestRow minutesLeft={0} totalMinutes={15} /></div>,
  "donor-milestone-tile": () => <div className="flex flex-wrap gap-3"><DonorMilestoneTile donations={7} nextAt={10} nextBadge="Silver donor" /><DonorMilestoneTile donations={10} nextAt={10} nextBadge="Silver donor" /></div>,
  "urgent-need-alert-row": () => <div className="flex w-full max-w-md flex-col gap-2"><UrgentNeedAlertRow group="O negative" units={40} site="Riverside Community Hall" deadline="by Friday" /></div>,
  "screening-result-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ScreeningResultRow test="Blood pressure" value="118 / 76" range="90 to 140 / 60 to 90" state="in-range" /><ScreeningResultRow test="Pulse" value="104 bpm" range="50 to 100 bpm" state="review" /><ScreeningResultRow test="Temperature" value="36.8 C" range="35.5 to 37.5 C" state="in-range" /></div>,
  "volunteer-shift-row": () => <div className="flex w-full max-w-md flex-col gap-2"><VolunteerShiftRow role="Registration desk" time="9:00 am to 12:00 pm" spotsLeft={2} /><VolunteerShiftRow role="Refreshment table" time="12:00 pm to 3:00 pm" spotsLeft={1} defaultSignedUp /><VolunteerShiftRow role="Car park guide" time="3:00 pm to 6:00 pm" spotsLeft={0} /></div>,
  "thank-you-certificate-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ThankYouCertificateRow donor="Amara Diallo" donations={10} issued="14 Jun" ready /><ThankYouCertificateRow donor="Tom Reyes" donations={5} issued="today" ready={false} /></div>,
};
