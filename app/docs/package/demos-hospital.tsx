"use client";

import * as React from "react";
import {
  CareTeamContactRow, DischargeChecklistRow, DoctorRoundTile, MealTrayOrderRow, MedicationRoundRow, NurseCallStatusRow, ParkingValidationRow,
  QuietHoursNotice, RoomBedTile, VisitingHoursRow, VisitorLimitChip, WristbandCheckRow,
} from "@goatui/react";

const W = [{ label: "Afternoon", from: "2:00 pm", to: "4:00 pm" }, { label: "Evening", from: "6:00 pm", to: "8:00 pm" }];

export const HOSPITAL_DEMOS: Record<string, () => React.ReactElement> = {
  "visiting-hours-row": () => <div className="flex w-full max-w-md flex-col gap-2"><VisitingHoursRow ward="Ward 4 East" windows={W} openIndex={0} /><VisitingHoursRow ward="Ward 4 West" windows={W} openIndex={null} nextOpens="6:00 pm" /></div>,
  "room-bed-tile": () => <div className="flex flex-wrap gap-3"><RoomBedTile room="412" bed="2" ward="Ward 4 East" floor={4} precaution="Masks required in this room" /><RoomBedTile room="418" bed="B" ward="Ward 4 East" floor={4} /></div>,
  "nurse-call-status-row": () => { const [s, setS] = React.useState<"idle" | "waiting" | "coming">("waiting"); return <div className="flex w-full max-w-md flex-col gap-2"><NurseCallStatusRow state={s} waitingMinutes={3} onCall={() => setS("waiting")} onCancel={() => setS("idle")} /><NurseCallStatusRow state="coming" onCancel={() => undefined} /></div>; },
  "meal-tray-order-row": () => <MealTrayOrderRow meal="Lunch" cutoff="10:30 am" defaultValue="soup" choices={[{ id: "soup", label: "Tomato soup and bread roll", note: "Vegetarian" }, { id: "rice", label: "Chicken and rice", note: "Soft food" }, { id: "pasta", label: "Pasta with vegetables", note: "Vegetarian" }]} />,
  "discharge-checklist-row": () => <DischargeChecklistRow defaultChecked={["meds", "letter"]} items={[{ id: "meds", label: "Pharmacy bag collected" }, { id: "letter", label: "Discharge letter received" }, { id: "follow", label: "Follow-up visit booked" }, { id: "ride", label: "Ride home arranged" }, { id: "belongings", label: "Belongings returned" }]} />,
  "visitor-limit-chip": () => <div className="flex flex-col items-start gap-2"><VisitorLimitChip current={1} limit={2} /><VisitorLimitChip current={2} limit={2} /></div>,
  "medication-round-row": () => <div className="flex w-full max-w-md flex-col gap-2"><MedicationRoundRow round="Early round" time="6:00 am" items={3} given minutesUntil={-120} /><MedicationRoundRow round="Morning round" time="8:00 am" items={4} given={false} minutesUntil={-15} /><MedicationRoundRow round="Midday round" time="12:00 pm" items={2} given={false} minutesUntil={0} /><MedicationRoundRow round="Evening round" time="6:00 pm" items={4} given={false} minutesUntil={45} /></div>,
  "quiet-hours-notice": () => <div className="flex w-full max-w-md flex-col gap-2"><QuietHoursNotice from="9:00 pm" to="7:00 am" active /><QuietHoursNotice from="9:00 pm" to="7:00 am" active={false} asks={["Please plan late visits before 8:00 pm"]} /></div>,
  "doctor-round-tile": () => <div className="flex flex-wrap gap-3"><DoctorRoundTile team="Medical team B" from="9:00 am" to="11:00 am" state="before" /><DoctorRoundTile team="Medical team B" from="9:00 am" to="11:00 am" state="during" /></div>,
  "wristband-check-row": () => <WristbandCheckRow defaultConfirmed={["Name"]} fields={[{ label: "Name", value: "Joseph Okafor" }, { label: "Date of birth", value: "14 Mar 1962" }, { label: "Allergy band", value: "Penicillin" }]} />,
  "parking-validation-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ParkingValidationRow carPark="Visitor car park B" ticket="B-20417" status="pending" /><ParkingValidationRow carPark="Visitor car park B" ticket="B-20398" status="validated" until="6:00 pm" /><ParkingValidationRow carPark="Visitor car park A" ticket="A-11872" status="expired" /></div>,
  "care-team-contact-row": () => <div className="flex w-full max-w-md flex-col gap-2"><CareTeamContactRow name="Grace Mwangi" role="Ward nurse" extension="4120" onShift shiftNote="7:00 pm" /><CareTeamContactRow name="Dr Hannah Cole" role="Ward doctor" extension="4188" onShift={false} shiftNote="Mon" /></div>,
};
