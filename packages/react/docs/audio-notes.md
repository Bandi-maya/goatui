# Audio and podcast UI: wiring notes

New files only. `src/audio.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead.

**Order dependency:** `playback-speed-menu`, `sleep-timer-menu` and the other radio groups import `useRovingKeys` from `components/creative-utils.ts` (Creative patch). Apply Creative first, or move that hook to a shared file.

## 1. src/index.ts (append at END)
```ts
export * from "./audio";
```
Names: PodcastEpisodeRow, AudioMiniPlayer, WaveformScrubber, PlaybackSpeedMenu, PLAYBACK_SPEEDS, EpisodeChapterList, SleepTimerMenu, PodcastShowHeader, AudioQueueList, AudioVolumeSlider, TranscriptViewer, PodcastSubscribeGroup, AudioLevelMeter, formatClock, formatTimeLeft, activeIndexAt, resamplePeaks, levelToDb, plus types (EpisodeChapter, SleepTimerValue, QueueItem, TranscriptCue, PodcastPlatformLink).
Collision check was against my own tree only (Music, Media not visible to me). Names use Podcast, Audio, Episode and Transcript prefixes, and ClipScrubber is untouched (WaveformScrubber is separate). Likeliest clashes: `formatClock`, `activeIndexAt`, `resamplePeaks`, `levelToDb`, type `QueueItem`. Rename with `as` at export if needed.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_H } from "./gallery-docs-h";` and before the marker `  ...GALLERY_DOCS_H,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_H } from "./gallery-demos-h";` and `  ...GALLERY_DEMOS_H,`

## 4. app/docs/package/component-families.ts
Add `"Audio",` to FAMILY_ORDER (before "Other"). Add to SLUG_FAMILY:
```ts
  // Audio
  "podcast-episode-row": "Audio", "audio-mini-player": "Audio", "waveform-scrubber": "Audio", "playback-speed-menu": "Audio", "episode-chapter-list": "Audio", "sleep-timer-menu": "Audio",
  "podcast-show-header": "Audio", "audio-queue-list": "Audio", "audio-volume-slider": "Audio", "transcript-viewer": "Audio", "podcast-subscribe-group": "Audio", "audio-level-meter": "Audio",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Audio**: AudioLevelMeter, AudioMiniPlayer, AudioQueueList, AudioVolumeSlider, EpisodeChapterList, PlaybackSpeedMenu, PodcastEpisodeRow, PodcastShowHeader, PodcastSubscribeGroup, SleepTimerMenu, TranscriptViewer, WaveformScrubber`

## 6. Notes
- These are UI only. None of them plays audio: wire an `<audio>` element or your player to the props and callbacks.
- PlaybackSpeedMenu and SleepTimerMenu are inline radio groups, not popover menus. Put them in a Popover if you want a menu.
- Pointer seeking on WaveformScrubber is not covered by jsdom tests (no layout). Keyboard seeking and the data helpers are tested.
- AudioLevelMeter does not read a microphone. Feed it levels from an AnalyserNode.
