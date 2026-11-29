"use client";

import React from "react";
import { GlassModal, GlassNavbar, GlassStepper } from "./horizonx/glass-shell";
import { GlassAvatar, GlassCard } from "./horizonx/glass-cards";
import { GlassTabs, GlassAccordion } from "./horizonx/glass-tabs";
import { GlassListItem, GlassNotificationCard } from "./horizonx/glass-lists";
import { GlassDatePicker, GlassTagInput } from "./horizonx/glass-pickers";
import { GlassCommandPalette, GlassDrawer } from "./horizonx/glass-overlays2";
import { GlassBreadcrumb, GlassPagination } from "./horizonx/glass-nav2";
import { GlassRating, GlassRangeSlider } from "./horizonx/glass-rate";
import { GlassSkeleton, GlassAvatarGroup, GlassStatCard, GlassEmptyState } from "./horizonx/glass-batch9b";
import { GlassSparkline, GlassTimeline, GlassStepperVertical, GlassToggleGroup } from "./horizonx/glass-batch10a";
import { GlassDropzone, GlassKanbanCard, GlassComment, GlassSearchBar } from "./horizonx/glass-batch10b";
import { GlassTable, GlassSidebar, GlassToolbar, GlassCarousel, GlassCalendar, GlassGauge, GlassChatThread, GlassColorPicker } from "./horizonx/glass-batch11";
import { GlassTreeView, GlassAudioPlayer, GlassOtpInput, GlassAlertBanner, GlassPricingCard, GlassCodeSnippet, GlassDock, GlassChatComposer } from "./horizonx/glass-batch12";
import { GlassFabSpeedDial, GlassTabBar, GlassBottomSheet, GlassLightbox, GlassTourCard, GlassConsentBanner, GlassKbdHint, GlassPasswordField } from "./horizonx/glass-batch13";
import { GlassPagination as GlassPaginationB, GlassBreadcrumbs, GlassUploadDropzone, GlassDateRangePicker, GlassNotificationCenter, GlassContextMenu, GlassRatingStars, GlassSkeleton as GlassSkeletonB } from "./horizonx/glass-batch14";
import { GlassToggleGroup as GlassToggleGroupB, GlassSlider as GlassSliderB, GlassRangeSlider as GlassRangeSliderB, GlassStepper as GlassStepperB, GlassAvatarStack, GlassEmptyState as GlassEmptyStateB, GlassFilterChips, GlassProgressRing, GlassSearchField } from "./horizonx/glass-batch15";

import { GlassAccordion as GlassAccordionB16, GlassTabPanels, GlassInfoTip, GlassStatCard as GlassStatCardB16, GlassTimeline as GlassTimelineB16, GlassKanbanColumn, GlassTagInput as GlassTagInputB16, GlassBannerCarousel } from "./horizonx/glass-batch16";
import { GlassBookingSlots, GlassShareLinkRow, GlassVersionHistory, GlassImageCropper, GlassReviewCard, GlassStorageMeter, GlassPaymentMethodRow, GlassStatusBadges } from "./horizonx/glass-batch17";
import { GlassMultiSelectDropdown, GlassInlineEditRow, GlassGalleryGrid, GlassPricingToggle, GlassOrderSummary, GlassActivityFeed, GlassSettingsSection, GlassCountdownChip } from "./horizonx/glass-batch18";
import { GlassDateField, GlassSwatchRow, GlassShippingTracker, GlassReferralCard, GlassChecklist, GlassShortcutList, GlassAttachmentRow, GlassQuoteBuilder } from "./horizonx/glass-batch19";
import { GlassInvoiceRow, GlassContractCard, GlassAvailabilityStrip, GlassGiftCard, GlassSessionChips, GlassOrderTotals, GlassPrintSizeSelector, GlassWatermarkToggle } from "./horizonx/glass-batch20";
import { GlassPortalLogin, GlassQualityRadios, GlassPayoutCard, GlassWeatherChip, GlassCalendarSync, GlassCouponInput, GlassAddonQtyRow, GlassInvoiceAging } from "./horizonx/glass-batch21";
import { GlassInviteRow, GlassBrandColorField, GlassSessionNote, GlassMiniSlotGrid, GlassTaxRateRow, GlassBackupStatus, GlassArchiveRow, GlassTimezoneRow } from "./horizonx/glass-batch22";
import { GlassShooterRow, GlassMoodTags, GlassDeliveryPicker, GlassPermitCard, GlassTravelFeeRow, GlassGalleryHint, GlassGearRow, GlassLocationCard } from "./horizonx/glass-batch23";

import { GlassRsvpSummary, GlassPrintProductRow, GlassSpreadApproval, GlassStudioCard, GlassReferralRank, GlassGallerySwitcher, GlassProofingRow, GlassSocialRow } from "./horizonx/glass-batch24";

/* More canvas liquid glass components (TSX). Layout and ink live in GlassHorizonFamily.css (loaded with this family). */

function Wrap({ children }: { children: React.ReactNode }) {
  // Canvas glass measures text and paints on mount, so render it on the client only.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return <div className="ghx-wrap">{mounted ? children : null}</div>;
}
function OpenBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button type="button" className="ghx-btn" onClick={onClick}>{children}</button>;
}

export function GlassNavbarDemo() {
  return <Wrap><GlassNavbar brand="GOAT" links={["Home", "Gallery", "About"]} /></Wrap>;
}
export function GlassStepperDemo() {
  return <Wrap><GlassStepper steps={["Import", "Edit", "Export"]} current={1} /></Wrap>;
}
export function GlassModalDemo() {
  const [open, setOpen] = React.useState(false);
  return <Wrap><OpenBtn onClick={() => setOpen(true)}>Open dialog</OpenBtn><GlassModal open={open} title="Delete 3 photos?" lines={["This cannot be undone."]} primaryLabel="Delete" onClose={() => setOpen(false)} /></Wrap>;
}
export function GlassAvatarsDemo() {
  return <Wrap><GlassAvatar initials="BM" size={56} /><GlassAvatar initials="AK" size={44} /><GlassAvatar initials="RJ" size={32} /></Wrap>;
}
export function GlassProfileCardDemo() {
  return <Wrap><GlassCard title="Bandi Maya" body={["Photographer", "128 sessions this year"]} footer="View profile" /></Wrap>;
}
export function GlassAccordionDemo() {
  return <Wrap><GlassAccordion items={[{ title: "Shoot details", content: "Golden hour session at the lakeside. Two outfits, roughly ninety minutes, about 120 frames." }, { title: "Delivery", content: "Edited gallery within five days. Full resolution downloads plus a web-sized set for sharing." }, { title: "Usage rights", content: "Personal use included. Commercial licensing available on request." }]} defaultOpen={0} /></Wrap>;
}
export function GlassListItemDemo() {
  return <Wrap><GlassListItem title="Maya lakeside" subtitle="128 photos · edited" value="2.1 GB" /></Wrap>;
}
export function GlassNotificationCardDemo() {
  return <Wrap><GlassNotificationCard title="Gallery ready" body="Your edited lakeside gallery is ready to view and share with clients." time="2 min ago" actions={["View", "Later"]} /></Wrap>;
}
export function GlassDatePickerDemo() {
  return <Wrap><GlassDatePicker /></Wrap>;
}
export function GlassTagInputDemo() {
  return <Wrap><GlassTagInput defaultTags={["portrait", "golden hour"]} /></Wrap>;
}
export function GlassCommandPaletteDemo() {
  const [open, setOpen] = React.useState(false);
  return <Wrap><OpenBtn onClick={() => setOpen(true)}>Open palette</OpenBtn><GlassCommandPalette open={open} onClose={() => setOpen(false)} commands={[{ label: "Export gallery", hint: "E" }, { label: "Share album", hint: "S" }, { label: "Edit session", hint: "⌘E" }, { label: "Archive shoot", hint: "A" }, { label: "Rename files", hint: "R" }]} onPick={() => setOpen(false)} /></Wrap>;
}
export function GlassDrawerDemo() {
  const [open, setOpen] = React.useState(false);
  return <Wrap><OpenBtn onClick={() => setOpen(true)}>Open drawer</OpenBtn><GlassDrawer open={open} title="Session details" onClose={() => setOpen(false)}><div style={{ display: "flex", flexDirection: "column", gap: 10, lineHeight: 1.6 }}><div>Lakeside golden hour, two outfits.</div><div>128 frames kept, 34 edited.</div><div>Delivery due Friday.</div></div></GlassDrawer></Wrap>;
}
export function GlassPaginationDemo() {
  return <Wrap><GlassPagination defaultPage={3} total={9} /></Wrap>;
}
export function GlassRatingDemo() {
  return <Wrap><GlassRating defaultValue={3} /></Wrap>;
}
export function GlassStatCardsDemo() {
  return <Wrap><GlassStatCard label="Sessions" value="128" delta="+12% vs May" deltaDir="up" width={150} /><GlassStatCard label="Cancels" value="3" delta="-2 vs May" deltaDir="down" width={150} /></Wrap>;
}
export function GlassSparklineDemo() {
  return <Wrap><GlassSparkline label="Bookings" value="1,284" data={[4, 6, 5, 8, 7, 10, 9, 12, 11, 14]} /></Wrap>;
}
export function GlassTimelineDemo() {
  return <Wrap><GlassTimeline items={[{ title: "Shoot completed", time: "Mon 18:20", done: true }, { title: "Culling done", time: "Tue 11:05", done: true }, { title: "Editing", time: "In progress" }, { title: "Delivery", time: "Due Friday" }]} /></Wrap>;
}
export function GlassKanbanCardDemo() {
  return <Wrap><GlassKanbanCard title="Lakeside edits - round 2" tag="Editing" members={["BM", "AK"]} comments={4} /></Wrap>;
}
