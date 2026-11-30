# Onboarding and product education: wiring notes

New files only. `src/onboarding.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead.

**Order dependency:** these files import `components/audio-utils.ts` (formatClock) and `components/creative-utils.ts` (useRovingKeys). Apply Creative, Audio, Video, then this patch.

## 1. src/index.ts (append at END)
```ts
export * from "./onboarding";
```
Names: SetupChecklistLauncher, FeatureCoachmark, WhatsNewModal, SetupProgressRail, HotspotBeacon, TipOfTheDayCard, ShortcutCheatSheet, TutorialEmptyState, WalkthroughVideoCard, MilestoneCard, HelpSearchTeaser, FeedbackNudge, checklistProgress, dayOfYear, tipIndexForDate, resolveShortcutKey, filterShortcutGroups, plus types (SetupTask, CoachmarkPlacement, WhatsNewSlide, SetupStepStatus, SetupRailStep, Tip, ShortcutGroup, ShortcutItem, TutorialStep, FeedbackResponse).
Collision check was against my own tree only (Onboarding, Overlays, Notifications, Settings and other workers' lists not visible). Likeliest clashes: `Tip`, `dayOfYear`, `ShortcutGroup`, `SetupTask`, `MilestoneCard`. Rename with `as` at export if needed.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_J } from "./gallery-docs-j";` and before the marker `  ...GALLERY_DOCS_J,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_J } from "./gallery-demos-j";` and `  ...GALLERY_DEMOS_J,`

## 4. app/docs/package/component-families.ts
Add `"Onboarding",` to FAMILY_ORDER (before "Other"). Add to SLUG_FAMILY:
```ts
  // Onboarding
  "setup-checklist-launcher": "Onboarding", "feature-coachmark": "Onboarding", "whats-new-modal": "Onboarding", "setup-progress-rail": "Onboarding", "hotspot-beacon": "Onboarding", "tip-of-the-day-card": "Onboarding",
  "shortcut-cheat-sheet": "Onboarding", "tutorial-empty-state": "Onboarding", "walkthrough-video-card": "Onboarding", "milestone-card": "Onboarding", "help-search-teaser": "Onboarding", "feedback-nudge": "Onboarding",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Onboarding**: FeatureCoachmark, FeedbackNudge, HelpSearchTeaser, HotspotBeacon, MilestoneCard, SetupChecklistLauncher, SetupProgressRail, ShortcutCheatSheet, TipOfTheDayCard, TutorialEmptyState, WalkthroughVideoCard, WhatsNewModal`

## 6. Notes
- UI only. Nothing stores progress, dismissals, or "don't show again"; wire those to your backend through the callbacks.
- FeatureCoachmark is anchored by wrapping the target. It is not modal and does not dim the page or trap focus.
- WhatsNewModal needs a Dialog, so it renders in a portal.
- TipOfTheDayCard picks by UTC day of year. Pass `date` to fix it.
- HotspotBeacon positions by percent inside a relatively positioned parent.
- No confetti in MilestoneCard. Status is announced with role status.
