"use client";

import * as React from "react";
import {
  LostItemReportRow, ItemDescriptionRow, LostWhereWhenRow, FoundMatchRow, OwnershipProofRow, CollectionHoursRow, HeldUntilRow, ItemPhotoRow, CourierReturnFeeRow, ItemDispositionRow, ContactPreferenceRow, CaseReferenceRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";
const IMG = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect width='400' height='160' fill='%23d4d4d4'/%3E%3Ctext x='200' y='88' font-size='20' text-anchor='middle' fill='%23404040'%3EPhoto of item%3C/text%3E%3C/svg%3E";

export const LOSTPROPERTY_DEMOS: Record<string, () => React.ReactElement> = {
  "lost-item-report-row": () => <div className={W}><LostItemReportRow item="Black backpack" category="Bags" /><LostItemReportRow item="Blue umbrella" category="Other" defaultReported /></div>,
  "item-description-row": () => <div className={W}><ItemDescriptionRow item="Backpack" category="bag" detail="Black, canvas, brand Trailhead" marks="A red keyring on the zip" /><ItemDescriptionRow item="Handset" category="phone" detail="Silver, cracked corner" /></div>,
  "lost-where-when-row": () => <div className={W}><LostWhereWhenRow place="18:30 train to Northgate" when="Tuesday around 18:30" note="Left on the luggage rack" /><LostWhereWhenRow when="Sometime last week" /></div>,
  "found-match-row": () => <div className={W}><FoundMatchRow item="Black canvas backpack" foundAt="Northgate station" level="strong" defaultDecision="mine" /><FoundMatchRow item="Dark grey bag" foundAt="Midford station" level="possible" /></div>,
  "ownership-proof-row": () => <OwnershipProofRow proofs={[{ id: "photo", label: "Photo of the item before it was lost", provided: true }, { id: "marks", label: "Describe the marks inside", provided: true }, { id: "id", label: "Photo ID at collection" }]} />,
  "collection-hours-row": () => <div className={W}><CollectionHoursRow office="Northgate lost property" openNow note="Bring photo ID" slots={[{ days: "Mon to Fri", hours: "09:00 to 17:00" }, { days: "Sat", hours: "10:00 to 14:00" }]} /><CollectionHoursRow office="Harbour City office" openNow={false} slots={[{ days: "Mon to Fri", hours: "08:00 to 16:00" }]} /></div>,
  "held-until-row": () => <div className={W}><HeldUntilRow item="Black backpack" until="12 Dec" daysLeft={9} /><HeldUntilRow item="Silver phone" until="5 Dec" daysLeft={2} /><HeldUntilRow item="Blue umbrella" until="26 Nov" daysLeft={-4} /></div>,
  "item-photo-row": () => <ItemPhotoRow photos={[{ id: "a", src: IMG, alt: "Front of the bag" }, { id: "b", src: IMG, alt: "Inside of the bag" }, { id: "c", src: IMG, alt: "Keyring on the zip" }]} />,
  "courier-return-fee-row": () => <div className={W}><CourierReturnFeeRow courier="Swift Courier" fee={8.5} eta="2 to 3 working days" defaultChecked /><CourierReturnFeeRow courier="Post Express" fee={0} /></div>,
  "item-disposition-row": () => <div className={W}><ItemDispositionRow item="Black backpack" status="held" /><ItemDispositionRow item="Silver phone" status="returned" date="3 Dec" /><ItemDispositionRow item="Blue umbrella" status="donated" date="9 Dec" note="Passed to a local charity" /><ItemDispositionRow item="Water bottle" status="disposed" date="9 Dec" /></div>,
  "contact-preference-row": () => <ContactPreferenceRow defaultSelected="sms" channels={[{ id: "sms", name: "Text message", detail: "Number ending 42" }, { id: "mail", name: "Email", detail: "m***@example.com" }, { id: "call", name: "Phone call", detail: "Weekdays only" }]} />,
  "case-reference-row": () => <CaseReferenceRow reference="LP-20418" opened="Tuesday 9 Dec" />,
};
