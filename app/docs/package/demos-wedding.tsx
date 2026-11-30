"use client";

import * as React from "react";
import {
  BudgetCategoryRow, ChecklistMonthRow, FittingAppointmentRow, GuestRsvpRow, HoneymoonCountdownTile, InviteStatusChip, PlaylistRequestRow,
  RegistryItemRow, RunOfDayRow, SeatingTableTile, TastingChoiceRow, VendorBookingRow,
} from "@goatui/react";

export const WEDDING_DEMOS: Record<string, () => React.ReactElement> = {
  "guest-rsvp-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GuestRsvpRow guest="The Okafor family" party={4} defaultValue="yes" /><GuestRsvpRow guest="Tomas Lindqvist" party={1} defaultValue="maybe" /><GuestRsvpRow guest="Priya and Dev Nair" party={2} /></div>,
  "seating-table-tile": () => <div className="flex w-full max-w-sm flex-col gap-2"><SeatingTableTile table="Table 4" seats={8} guests={["Ana Ruiz", "Ben Ruiz", "Mei Tan", "Joel Park", "Ivy Cole"]} /><SeatingTableTile table="Table 2" seats={6} guests={["Sam Ode", "Lia Ode", "Kofi Mensah", "Ada Mensah", "Noor Aziz", "Tariq Aziz"]} /></div>,
  "vendor-booking-row": () => <div className="flex w-full max-w-md flex-col gap-2"><VendorBookingRow vendor="Fernhill Florals" role="Florist" status="quoted" price="$1,800" deposit="Deposit due 3 Mar" /><VendorBookingRow vendor="Lark Street Photo" role="Photographer" status="booked" price="$3,200" deposit="Deposit paid" /><VendorBookingRow vendor="Harbor Strings" role="Quartet" status="contacted" price="$900" /></div>,
  "budget-category-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BudgetCategoryRow category="Venue" planned={6000} spent={4500} /><BudgetCategoryRow category="Flowers" planned={1500} spent={1800} /><BudgetCategoryRow category="Music" planned={1200} spent={1200} /></div>,
  "run-of-day-row": () => <ol className="w-full max-w-md"><RunOfDayRow time="1:00 pm" event="Guests arrive" owner="Ushers" length="30 min" stage="done" /><RunOfDayRow time="1:30 pm" event="Ceremony" owner="Officiant" length="25 min" stage="now" /><RunOfDayRow time="2:00 pm" event="Group photos" owner="Photographer" length="40 min" stage="next" /><RunOfDayRow time="3:00 pm" event="Dinner" owner="Caterer" length="90 min" stage="later" last /></ol>,
  "fitting-appointment-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FittingAppointmentRow item="Dress" fitting={2} of={3} when="Sat 9 Mar, 11:00 am" shop="Willow Bridal" defaultConfirmed /><FittingAppointmentRow item="Suit" fitting={1} of={2} when="Tue 12 Mar, 5:30 pm" shop="Gaunt and Sons" /></div>,
  "tasting-choice-row": () => <TastingChoiceRow course="Main course" defaultValue="lamb" options={[{ id: "lamb", name: "Herb crusted lamb", note: "Served with potato gratin" }, { id: "salmon", name: "Roast salmon", note: "Gluten free" }, { id: "squash", name: "Stuffed squash", note: "Vegetarian" }]} />,
  "honeymoon-countdown-tile": () => <div className="flex flex-wrap gap-3"><HoneymoonCountdownTile destination="Lisbon and Madeira" daysLeft={93} departs="Sun 16 Jun" /><HoneymoonCountdownTile destination="Lisbon and Madeira" daysLeft={1} departs="Sun 16 Jun" /></div>,
  "registry-item-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RegistryItemRow item="Stoneware dinner plates" price="$24" wanted={8} gifted={5} /><RegistryItemRow item="Cast iron pot" price="$120" wanted={1} gifted={1} /></div>,
  "playlist-request-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PlaylistRequestRow song="At Last" artist="Etta James" requestedBy="Nan" defaultValue="must" /><PlaylistRequestRow song="Macarena" artist="Los del Rio" requestedBy="Uncle Ray" defaultValue="never" /></div>,
  "invite-status-chip": () => <div className="flex flex-wrap gap-2"><InviteStatusChip status="draft" /><InviteStatusChip status="sent" /><InviteStatusChip status="opened" /><InviteStatusChip status="replied" /></div>,
  "checklist-month-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ChecklistMonthRow month="6 months out" defaultOpen defaultTasks={[{ id: "a", label: "Book the venue", done: true }, { id: "b", label: "Hire a photographer", done: true }, { id: "c", label: "Send save the dates", done: false }]} /><ChecklistMonthRow month="3 months out" defaultTasks={[{ id: "d", label: "Order invitations", done: false }, { id: "e", label: "First dress fitting", done: false }]} /></div>,
};
