"use client";

import type { ReactElement } from "react";
import {
  CopyButton,
  CountdownUndoButton,
  DisabledReasonButton,
  FlairButton,
  HoldButton,
  IconExpandButton,
  IconToggleButton,
  InkSheenButton,
  InlineConfirmButton,
  LinkButton,
  MagneticButton,
  MultiSelectFilterButton,
  NotificationBellButton,
  PlayPauseButton,
  PressButton,
  QuantityStepper,
  ReactionButton,
  SkipButton,
  StatusButton,
  UploadButton,
  ViewSwitch,
} from "@goatui/react";

const Dot = ({ c = "\u2605" }: { c?: string }) => <span aria-hidden>{c}</span>;

export const BUTTON_DEMOS: Record<string, () => ReactElement> = {
  "status-button": () => <StatusButton onAction={() => new Promise((r) => setTimeout(r, 1200))} />,
  "copy-button": () => <CopyButton value="https://goatui.vercel.app" />,
  "quantity-stepper": () => <QuantityStepper defaultValue={2} min={1} max={9} />,
  "press-button": () => <PressButton aria-label="Like" icon={<Dot c={"\u2661"} />} pressedIcon={<Dot c={"\u2665"} />} count={24} />,
  "hold-button": () => <HoldButton>Hold to delete</HoldButton>,
  "flair-button": () => (
    <div className="flex flex-wrap gap-4">
      {(["arcade", "brutalist", "soft", "glass", "keycap", "outline-ripple"] as const).map((f) => (
        <FlairButton key={f} flair={f} shortcut="Enter">
          {f}
        </FlairButton>
      ))}
    </div>
  ),
  "ink-sheen-button": () => <InkSheenButton>Get started</InkSheenButton>,
  "play-pause-button": () => <PlayPauseButton />,
  "skip-button": () => (
    <div className="flex items-center gap-2">
      <SkipButton direction="prev" />
      <SkipButton direction="next" />
    </div>
  ),
  "icon-toggle-button": () => <IconToggleButton icon={<Dot />} label="Star item" />,
  "countdown-undo-button": () => <CountdownUndoButton>Send message</CountdownUndoButton>,
  "icon-expand-button": () => <IconExpandButton icon={<Dot c="+" />} label="New gallery" />,
  "magnetic-button": () => <MagneticButton>Book a session</MagneticButton>,
  "multi-select-filter-button": () => (
    <div className="min-h-48">
      <MultiSelectFilterButton
        label="Status"
        options={[
          { value: "open", label: "Open" },
          { value: "review", label: "In review" },
          { value: "done", label: "Done" },
        ]}
      />
    </div>
  ),
  "inline-confirm-button": () => <InlineConfirmButton>Delete gallery</InlineConfirmButton>,
  "notification-bell-button": () => <NotificationBellButton count={7} />,
  "view-switch": () => <ViewSwitch />,
  "reaction-button": () => (
    <div className="pt-14">
      <ReactionButton />
    </div>
  ),
  "link-button": () => (
    <div className="flex gap-4">
      <LinkButton arrow="back">Back</LinkButton>
      <LinkButton arrow="forward">Skip</LinkButton>
    </div>
  ),
  "upload-button": () => <UploadButton accept="image/*">Upload photo</UploadButton>,
  "disabled-reason-button": () => <DisabledReasonButton reason="Add a cover photo to publish.">Publish</DisabledReasonButton>,
};
