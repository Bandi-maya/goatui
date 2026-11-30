"use client";

import * as React from "react";
import {
  ChapterList, DownloadManagerRow, EpisodeRatingRow, PodcastDownloadEpisodeRow, MiniPlayerBar, PlaybackSpeedPicker, QueueItemRow, ShowHeader, ShowNotesBlock,
  SkipSilenceRow, SleepTimerSheet, TranscriptLine,
} from "@goatui/react";

const Queue = () => {
  const [q, setQ] = React.useState([{ id: "a", t: "Why focus is a skill", m: "Deep Work, 41 min" }, { id: "b", t: "The two hour rule", m: "Deep Work, 38 min" }, { id: "c", t: "Interview: Ana Ruiz", m: "Small Talk, 52 min" }]);
  const move = (i: number, d: "up" | "down") => setQ((x) => { const n = [...x], j = d === "up" ? i - 1 : i + 1; [n[i], n[j]] = [n[j], n[i]]; return n; });
  return <ul className="flex w-full max-w-md flex-col gap-2">{q.map((e, i) => <QueueItemRow key={e.id} title={e.t} meta={e.m} position={i + 1} total={q.length} playing={i === 0} onMove={(d) => move(i, d)} onRemove={() => setQ((x) => x.filter((k) => k.id !== e.id))} />)}</ul>;
};
const Play = () => { const [p, setP] = React.useState(true); return <MiniPlayerBar title="Why focus is a skill" show="Deep Work" playing={p} progress={0.32} onPlayToggle={() => setP((x) => !x)} onSkipBack={() => undefined} onSkipForward={() => undefined} onExpand={() => undefined} />; };
const Sleep = () => { const [v, setV] = React.useState<string | null>("15"); return <SleepTimerSheet value={v} secondsLeft={754} choices={[{ id: "5", label: "5 minutes" }, { id: "15", label: "15 minutes" }, { id: "30", label: "30 minutes" }, { id: "eoe", label: "End of episode" }]} onChoose={setV} onTurnOff={() => setV(null)} />; };

export const PODCAST_DEMOS: Record<string, () => React.ReactElement> = {
  "podcast-download-episode-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PodcastDownloadEpisodeRow title="Why focus is a skill" meta="Deep Work, 3 Nov" minutes={41} playedMinutes={12} playing download="downloaded" /><PodcastDownloadEpisodeRow title="The two hour rule" meta="Deep Work, 27 Oct" minutes={38} download="downloading" downloadProgress={0.6} /><PodcastDownloadEpisodeRow title="Interview: Ana Ruiz" meta="Small Talk, 20 Oct" minutes={52} playedMinutes={52} /></div>,
  "show-header": () => <ShowHeader title="Deep Work" host="Sam Kay" category="Productivity" subscribers={12400} description="Weekly conversations about focus, craft and getting meaningful work done without burning out." />,
  "playback-speed-picker": () => <PlaybackSpeedPicker defaultValue={1.25} />,
  "sleep-timer-sheet": () => <Sleep />,
  "chapter-list": () => <ChapterList position={410} chapters={[{ id: "a", title: "Cold open", start: 0 }, { id: "b", title: "Why attention is scarce", start: 95 }, { id: "c", title: "The two hour rule", start: 372 }, { id: "d", title: "Listener questions", start: 1480 }, { id: "e", title: "Closing thoughts", start: 2330 }]} />,
  "queue-item-row": () => <Queue />,
  "transcript-line": () => <div className="flex w-full max-w-md flex-col"><TranscriptLine time={88} speaker="Sam" text="Most people think focus is about willpower." highlight="focus" /><TranscriptLine active time={95} speaker="Ana" text="It is more like a muscle. You build focus slowly, and you protect it." highlight="focus" /><TranscriptLine time={104} speaker="Sam" text="So where do you start with that?" highlight="focus" /></div>,
  "mini-player-bar": () => <Play />,
  "skip-silence-row": () => <SkipSilenceRow defaultChecked savedMinutes={6} totalSavedMinutes={95} />,
  "download-manager-row": () => <div className="flex w-full max-w-md flex-col gap-2"><DownloadManagerRow title="Why focus is a skill" status="downloading" progress={0.42} size="48 MB" speed="2.1 MB/s" onPause={() => undefined} onCancel={() => undefined} /><DownloadManagerRow title="The two hour rule" status="paused" progress={0.7} size="44 MB" onResume={() => undefined} onCancel={() => undefined} /><DownloadManagerRow title="Interview: Ana Ruiz" status="failed" error="No connection" onRetry={() => undefined} onCancel={() => undefined} /><DownloadManagerRow title="Cold open" status="done" size="9 MB" /></div>,
  "show-notes-block": () => <ShowNotesBlock paragraphs={["In this episode we look at why focus feels harder than it used to, and what to do about it.", "Ana walks through her two hour rule and how she protects the first block of the day.", "We also answer listener questions about notifications and open offices."]} links={[{ id: "a", label: "Ana's newsletter", href: "#" }, { id: "b", label: "The book we mention", href: "#" }]} />,
  "episode-rating-row": () => <EpisodeRatingRow upCount={184} downCount={12} />,
};
