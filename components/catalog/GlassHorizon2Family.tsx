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
export function GlassTabsDemo() {
  return <Wrap><GlassTabs tabs={["Photos", "Albums", "Favorites"]} defaultActive={1} /></Wrap>;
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
export function GlassBreadcrumbDemo() {
  return <Wrap><GlassBreadcrumb items={["Gallery", "Lakeside", "Edits"]} /></Wrap>;
}
export function GlassPaginationDemo() {
  return <Wrap><GlassPagination defaultPage={3} total={9} /></Wrap>;
}
export function GlassRatingDemo() {
  return <Wrap><GlassRating defaultValue={3} /></Wrap>;
}
export function GlassRangeSliderDemo() {
  return <Wrap><GlassRangeSlider defaultLow={20} defaultHigh={70} /></Wrap>;
}
export function GlassSkeletonDemo() {
  return <Wrap><GlassSkeleton lines={3} avatar /></Wrap>;
}
export function GlassAvatarGroupDemo() {
  return <Wrap><GlassAvatarGroup members={["BM", "AK", "RJ", "SP", "TN", "KV"]} /></Wrap>;
}
export function GlassStatCardsDemo() {
  return <Wrap><GlassStatCard label="Sessions" value="128" delta="+12% vs May" deltaDir="up" width={150} /><GlassStatCard label="Cancels" value="3" delta="-2 vs May" deltaDir="down" width={150} /></Wrap>;
}
export function GlassEmptyStateDemo() {
  return <Wrap><GlassEmptyState title="No galleries yet" body="Create your first gallery to share edited sessions with clients." actionLabel="New gallery" /></Wrap>;
}
export function GlassSparklineDemo() {
  return <Wrap><GlassSparkline label="Bookings" value="1,284" data={[4, 6, 5, 8, 7, 10, 9, 12, 11, 14]} /></Wrap>;
}
export function GlassTimelineDemo() {
  return <Wrap><GlassTimeline items={[{ title: "Shoot completed", time: "Mon 18:20", done: true }, { title: "Culling done", time: "Tue 11:05", done: true }, { title: "Editing", time: "In progress" }, { title: "Delivery", time: "Due Friday" }]} /></Wrap>;
}
export function GlassStepperVerticalDemo() {
  return <Wrap><GlassStepperVertical steps={["Import", "Edit", "Export"]} current={1} /></Wrap>;
}
export function GlassToggleGroupDemo() {
  return <Wrap><GlassToggleGroup options={["RAW", "JPEG", "TIFF"]} defaultOn={["JPEG"]} /></Wrap>;
}
export function GlassDropzoneDemo() {
  return <Wrap><GlassDropzone /></Wrap>;
}
export function GlassKanbanCardDemo() {
  return <Wrap><GlassKanbanCard title="Lakeside edits - round 2" tag="Editing" members={["BM", "AK"]} comments={4} /></Wrap>;
}
export function GlassCommentDemo() {
  return <Wrap><GlassComment author="Arjun K" time="1h ago" text="The warm grade on the second set is perfect. Can we keep the same tone for the gallery cover?" /></Wrap>;
}
export function GlassSearchBarDemo() {
  return <Wrap><GlassSearchBar /></Wrap>;
}
export function GlassTableDemo() {
  return <Wrap><GlassTable /></Wrap>;
}
export function GlassSidebarDemo() {
  return <Wrap><GlassSidebar /></Wrap>;
}
export function GlassToolbarDemo() {
  return <Wrap><GlassToolbar /></Wrap>;
}
export function GlassCarouselDemo() {
  return <Wrap><GlassCarousel /></Wrap>;
}
export function GlassCalendarDemo() {
  return <Wrap><GlassCalendar /></Wrap>;
}
export function GlassGaugeDemo() {
  return <Wrap><GlassGauge /></Wrap>;
}
export function GlassChatThreadDemo() {
  return <Wrap><GlassChatThread /></Wrap>;
}
export function GlassColorPickerDemo() {
  return <Wrap><GlassColorPicker /></Wrap>;
}
export function GlassTreeViewDemo() {
  return <Wrap><GlassTreeView /></Wrap>;
}
export function GlassAudioPlayerDemo() {
  return <Wrap><GlassAudioPlayer /></Wrap>;
}
export function GlassOtpInputDemo() {
  return <Wrap><GlassOtpInput /></Wrap>;
}
export function GlassAlertBannerDemo() {
  return <Wrap><GlassAlertBanner /></Wrap>;
}
export function GlassPricingCardDemo() {
  return <Wrap><GlassPricingCard /></Wrap>;
}
export function GlassCodeSnippetDemo() {
  return <Wrap><GlassCodeSnippet /></Wrap>;
}
export function GlassDockDemo() {
  return <Wrap><GlassDock /></Wrap>;
}
export function GlassChatComposerDemo() {
  return <Wrap><GlassChatComposer /></Wrap>;
}
export function GlassFabSpeedDialDemo() {
  return <Wrap><GlassFabSpeedDial /></Wrap>;
}
export function GlassTabBarDemo() {
  return <Wrap><GlassTabBar /></Wrap>;
}
export function GlassBottomSheetDemo() {
  return <Wrap><GlassBottomSheet /></Wrap>;
}
export function GlassLightboxDemo() {
  return <Wrap><GlassLightbox /></Wrap>;
}
export function GlassTourCardDemo() {
  return <Wrap><GlassTourCard /></Wrap>;
}
export function GlassConsentBannerDemo() {
  return <Wrap><GlassConsentBanner /></Wrap>;
}
export function GlassKbdHintDemo() {
  return <Wrap><GlassKbdHint /></Wrap>;
}
export function GlassPasswordFieldDemo() {
  return <Wrap><GlassPasswordField /></Wrap>;
}
export function GlassPaginationBarDemo() {
  return <Wrap><GlassPaginationB /></Wrap>;
}
export function GlassBreadcrumbsDemo() {
  return <Wrap><GlassBreadcrumbs /></Wrap>;
}
export function GlassUploadDropzoneDemo() {
  return <Wrap><GlassUploadDropzone /></Wrap>;
}
export function GlassDateRangePickerDemo() {
  return <Wrap><GlassDateRangePicker /></Wrap>;
}
export function GlassNotificationCenterDemo() {
  return <Wrap><GlassNotificationCenter /></Wrap>;
}
export function GlassContextMenuDemo() {
  return <Wrap><GlassContextMenu /></Wrap>;
}
export function GlassRatingStarsDemo() {
  return <Wrap><GlassRatingStars /></Wrap>;
}
export function GlassSkeletonBlockDemo() {
  return <Wrap><GlassSkeletonB /></Wrap>;
}
export function GlassToggleGroupBarDemo() {
  return <Wrap><GlassToggleGroupB /></Wrap>;
}
export function GlassSliderValueDemo() {
  return <Wrap><GlassSliderB /></Wrap>;
}
export function GlassRangeSliderValueDemo() {
  return <Wrap><GlassRangeSliderB /></Wrap>;
}
export function GlassStepperTrackDemo() {
  return <Wrap><GlassStepperB /></Wrap>;
}
export function GlassAvatarStackDemo() {
  return <Wrap><GlassAvatarStack /></Wrap>;
}
export function GlassEmptyStateCardDemo() {
  return <Wrap><GlassEmptyStateB /></Wrap>;
}
export function GlassFilterChipsDemo() {
  return <Wrap><GlassFilterChips /></Wrap>;
}
export function GlassProgressRingDemo() {
  return <Wrap><GlassProgressRing /></Wrap>;
}
export function GlassSearchFieldDemo() {
  return <Wrap><GlassSearchField /></Wrap>;
}
export function GlassAccordionB16Demo() {
  return <Wrap><GlassAccordionB16 /></Wrap>;
}
export function GlassTabPanelsDemo() {
  return <Wrap><GlassTabPanels /></Wrap>;
}
export function GlassInfoTipDemo() {
  return <Wrap><GlassInfoTip /></Wrap>;
}
export function GlassStatCardDemo() {
  return <Wrap><GlassStatCardB16 /></Wrap>;
}
export function GlassTimelineB16Demo() {
  return <Wrap><GlassTimelineB16 /></Wrap>;
}
export function GlassKanbanColumnDemo() {
  return <Wrap><GlassKanbanColumn /></Wrap>;
}
export function GlassTagInputB16Demo() {
  return <Wrap><GlassTagInputB16 /></Wrap>;
}
export function GlassBannerCarouselDemo() {
  return <Wrap><GlassBannerCarousel /></Wrap>;
}
export function GlassBookingSlotsDemo() {
  return <Wrap><GlassBookingSlots /></Wrap>;
}
export function GlassShareLinkRowDemo() {
  return <Wrap><GlassShareLinkRow /></Wrap>;
}
export function GlassVersionHistoryDemo() {
  return <Wrap><GlassVersionHistory /></Wrap>;
}
export function GlassImageCropperDemo() {
  return <Wrap><GlassImageCropper /></Wrap>;
}
export function GlassReviewCardDemo() {
  return <Wrap><GlassReviewCard /></Wrap>;
}
export function GlassStorageMeterDemo() {
  return <Wrap><GlassStorageMeter /></Wrap>;
}
export function GlassPaymentMethodRowDemo() {
  return <Wrap><GlassPaymentMethodRow /></Wrap>;
}
export function GlassStatusBadgesDemo() {
  return <Wrap><GlassStatusBadges /></Wrap>;
}
export function GlassMultiSelectDropdownDemo() {
  return <Wrap><GlassMultiSelectDropdown /></Wrap>;
}
export function GlassInlineEditRowDemo() {
  return <Wrap><GlassInlineEditRow /></Wrap>;
}
export function GlassGalleryGridDemo() {
  return <Wrap><GlassGalleryGrid /></Wrap>;
}
export function GlassPricingToggleDemo() {
  return <Wrap><GlassPricingToggle /></Wrap>;
}
export function GlassOrderSummaryDemo() {
  return <Wrap><GlassOrderSummary /></Wrap>;
}
export function GlassActivityFeedDemo() {
  return <Wrap><GlassActivityFeed /></Wrap>;
}
export function GlassSettingsSectionDemo() {
  return <Wrap><GlassSettingsSection /></Wrap>;
}
export function GlassCountdownChipDemo() {
  return <Wrap><GlassCountdownChip /></Wrap>;
}
export function GlassDateFieldDemo() {
  return <Wrap><GlassDateField /></Wrap>;
}
export function GlassSwatchRowDemo() {
  return <Wrap><GlassSwatchRow /></Wrap>;
}
export function GlassShippingTrackerDemo() {
  return <Wrap><GlassShippingTracker /></Wrap>;
}
export function GlassReferralCardDemo() {
  return <Wrap><GlassReferralCard /></Wrap>;
}
export function GlassChecklistDemo() {
  return <Wrap><GlassChecklist /></Wrap>;
}
export function GlassShortcutListDemo() {
  return <Wrap><GlassShortcutList /></Wrap>;
}
export function GlassAttachmentRowDemo() {
  return <Wrap><GlassAttachmentRow /></Wrap>;
}
export function GlassQuoteBuilderDemo() {
  return <Wrap><GlassQuoteBuilder /></Wrap>;
}
export function GlassInvoiceRowDemo() {
  return <Wrap><GlassInvoiceRow /></Wrap>;
}
export function GlassContractCardDemo() {
  return <Wrap><GlassContractCard /></Wrap>;
}
export function GlassAvailabilityStripDemo() {
  return <Wrap><GlassAvailabilityStrip /></Wrap>;
}
export function GlassGiftCardDemo() {
  return <Wrap><GlassGiftCard /></Wrap>;
}
export function GlassSessionChipsDemo() {
  return <Wrap><GlassSessionChips /></Wrap>;
}
export function GlassOrderTotalsDemo() {
  return <Wrap><GlassOrderTotals /></Wrap>;
}
export function GlassPrintSizeSelectorDemo() {
  return <Wrap><GlassPrintSizeSelector /></Wrap>;
}
export function GlassWatermarkToggleDemo() {
  return <Wrap><GlassWatermarkToggle /></Wrap>;
}
export function GlassPortalLoginDemo() {
  return <Wrap><GlassPortalLogin /></Wrap>;
}
export function GlassQualityRadiosDemo() {
  return <Wrap><GlassQualityRadios /></Wrap>;
}
export function GlassPayoutCardDemo() {
  return <Wrap><GlassPayoutCard /></Wrap>;
}
export function GlassWeatherChipDemo() {
  return <Wrap><GlassWeatherChip /></Wrap>;
}
export function GlassCalendarSyncDemo() {
  return <Wrap><GlassCalendarSync /></Wrap>;
}
export function GlassCouponInputDemo() {
  return <Wrap><GlassCouponInput /></Wrap>;
}
export function GlassAddonQtyRowDemo() {
  return <Wrap><GlassAddonQtyRow /></Wrap>;
}
export function GlassInvoiceAgingDemo() {
  return <Wrap><GlassInvoiceAging /></Wrap>;
}
export function GlassInviteRowDemo() {
  return <Wrap><GlassInviteRow /></Wrap>;
}
export function GlassBrandColorFieldDemo() {
  return <Wrap><GlassBrandColorField /></Wrap>;
}
export function GlassSessionNoteDemo() {
  return <Wrap><GlassSessionNote /></Wrap>;
}
export function GlassMiniSlotGridDemo() {
  return <Wrap><GlassMiniSlotGrid /></Wrap>;
}
export function GlassTaxRateRowDemo() {
  return <Wrap><GlassTaxRateRow /></Wrap>;
}
export function GlassBackupStatusDemo() {
  return <Wrap><GlassBackupStatus /></Wrap>;
}
export function GlassArchiveRowDemo() {
  return <Wrap><GlassArchiveRow /></Wrap>;
}
export function GlassTimezoneRowDemo() {
  return <Wrap><GlassTimezoneRow /></Wrap>;
}
export function GlassShooterRowDemo() {
  return <Wrap><GlassShooterRow /></Wrap>;
}
export function GlassMoodTagsDemo() {
  return <Wrap><GlassMoodTags /></Wrap>;
}
export function GlassDeliveryPickerDemo() {
  return <Wrap><GlassDeliveryPicker /></Wrap>;
}
export function GlassPermitCardDemo() {
  return <Wrap><GlassPermitCard /></Wrap>;
}
export function GlassTravelFeeRowDemo() {
  return <Wrap><GlassTravelFeeRow /></Wrap>;
}
export function GlassGalleryHintDemo() {
  return <Wrap><GlassGalleryHint /></Wrap>;
}
export function GlassGearRowDemo() {
  return <Wrap><GlassGearRow /></Wrap>;
}
export function GlassLocationCardDemo() {
  return <Wrap><GlassLocationCard /></Wrap>;
}
export function GlassRsvpSummaryDemo() {
  return <Wrap><GlassRsvpSummary /></Wrap>;
}
export function GlassPrintProductRowDemo() {
  return <Wrap><GlassPrintProductRow /></Wrap>;
}
export function GlassSpreadApprovalDemo() {
  return <Wrap><GlassSpreadApproval /></Wrap>;
}
export function GlassStudioCardDemo() {
  return <Wrap><GlassStudioCard /></Wrap>;
}
export function GlassReferralRankDemo() {
  return <Wrap><GlassReferralRank /></Wrap>;
}
export function GlassGallerySwitcherDemo() {
  return <Wrap><GlassGallerySwitcher /></Wrap>;
}
export function GlassProofingRowDemo() {
  return <Wrap><GlassProofingRow /></Wrap>;
}
export function GlassSocialRowDemo() {
  return <Wrap><GlassSocialRow /></Wrap>;
}
