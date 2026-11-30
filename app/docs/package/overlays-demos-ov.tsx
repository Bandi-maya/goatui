"use client";

import * as React from "react";
import {
  ActionToast,
  AnchoredPopover,
  BannerStack,
  DelayedHoverCard,
  NestedContextMenu,
  RichTooltip,
  SeverityAlertDialog,
  SnapBottomDrawer,
  StackedSideSheet,
  TourSpotlight,
  TypedConfirmDialog,
  ZoomLightbox,
} from "@goatui/react";
import { Button } from "@goatui/react";

/* Live demos for the overlay and feedback extras set (worker C). Separate
   file so parallel workers never collide on demos.tsx. */
export function OverlaysDemosOv() {
  const [drawer, setDrawer] = React.useState(false);
  const [sheet, setSheet] = React.useState(false);
  const [typed, setTyped] = React.useState(false);
  const [tour, setTour] = React.useState(false);
  const [lightbox, setLightbox] = React.useState(false);
  const [alert, setAlert] = React.useState(false);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setDrawer(true)}>Open bottom drawer</Button>
        <Button variant="outline" onClick={() => setSheet(true)}>Open side sheet</Button>
        <Button variant="outline" onClick={() => setTyped(true)}>Typed confirm</Button>
        <Button variant="outline" onClick={() => setTour(true)}>Start tour</Button>
        <Button variant="outline" onClick={() => setLightbox(true)}>Open lightbox</Button>
        <Button variant="outline" onClick={() => setAlert(true)}>Severity alert</Button>
      </div>
      <SnapBottomDrawer open={drawer} onOpenChange={setDrawer} title="Filters">
        <p>Snap the drawer between heights with the handle or the dots.</p>
      </SnapBottomDrawer>
      <StackedSideSheet open={sheet} onOpenChange={setSheet} />
      <TypedConfirmDialog open={typed} onOpenChange={setTyped} confirmText="DELETE" />
      <TourSpotlight open={tour} onOpenChange={setTour} />
      <ZoomLightbox open={lightbox} onOpenChange={setLightbox} caption="Demo lightbox" />
      <SeverityAlertDialog open={alert} onOpenChange={setAlert} severity="destructive" />
      <AnchoredPopover trigger="Anchored popover">Popover with arrow and flip.</AnchoredPopover>
      <DelayedHoverCard trigger="Hover for the card">Hover card with delays.</DelayedHoverCard>
      <RichTooltip trigger="Rich tooltip" title="Help" content={<span>Any node can live here.</span>} />
      <ActionToast title="Item deleted" description="Moved to trash." />
      <BannerStack />
      <NestedContextMenu />
    </div>
  );
}
