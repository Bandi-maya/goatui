// Onboarding tours and product education family barrel. Not wired into src/index.ts: see docs/onboarding-notes.md for the exact lines.
export { SetupChecklistLauncher, type SetupChecklistLauncherProps, type SetupTask } from "./components/setup-checklist-launcher";
export { FeatureCoachmark, type FeatureCoachmarkProps, type CoachmarkPlacement } from "./components/feature-coachmark";
export { WhatsNewModal, type WhatsNewModalProps, type WhatsNewSlide } from "./components/whats-new-modal";
export { SetupProgressRail, type SetupProgressRailProps, type SetupRailStep, type SetupStepStatus } from "./components/setup-progress-rail";
export { HotspotBeacon, type HotspotBeaconProps } from "./components/hotspot-beacon";
export { TipOfTheDayCard, type TipOfTheDayCardProps, type Tip } from "./components/tip-of-the-day-card";
export { ShortcutCheatSheet, type ShortcutCheatSheetProps } from "./components/shortcut-cheat-sheet";
export { TutorialEmptyState, type TutorialEmptyStateProps, type TutorialStep } from "./components/tutorial-empty-state";
export { WalkthroughVideoCard, type WalkthroughVideoCardProps } from "./components/walkthrough-video-card";
export { MilestoneCard, type MilestoneCardProps } from "./components/milestone-card";
export { HelpSearchTeaser, type HelpSearchTeaserProps } from "./components/help-search-teaser";
export { FeedbackNudge, type FeedbackNudgeProps, type FeedbackResponse } from "./components/feedback-nudge";
export { checklistProgress, dayOfYear, tipIndexForDate, resolveShortcutKey, filterShortcutGroups, type ShortcutGroup, type ShortcutItem } from "./components/onboarding-utils";
