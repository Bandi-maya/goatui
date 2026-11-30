"use client";

import * as React from "react";
import { AudioLevelMeter, AudioMiniPlayer, AudioQueueList, AudioVolumeSlider, EpisodeChapterList, PlaybackSpeedMenu, PodcastEpisodeRow, PodcastShowHeader, PodcastSubscribeGroup, SleepTimerMenu, TranscriptViewer, WaveformScrubber } from "@goatui/react";

const PEAKS = Array.from({ length: 120 }, (_, i) => 0.25 + 0.55 * Math.abs(Math.sin(i / 7)) * (0.6 + 0.4 * Math.abs(Math.cos(i / 13))));
const DURATION = 1800;

function PlayerDemo() {
  const [t, setT] = React.useState(600);
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => Math.min(DURATION, x + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <div className="grid max-w-md gap-3">
      <WaveformScrubber amplitudes={PEAKS} progress={t / DURATION} onSeek={(p) => setT(Math.round(p * DURATION))} />
      <AudioMiniPlayer title="Why feeds feel calm" subtitle="Design Notes" currentTime={t} duration={DURATION} playing={playing} onPlayPause={() => setPlaying((p) => !p)} onSkipBack={() => setT((x) => Math.max(0, x - 15))} onSkipForward={() => setT((x) => Math.min(DURATION, x + 30))} />
    </div>
  );
}

function ChaptersDemo() {
  const [t, setT] = React.useState(130);
  return <div className="max-w-sm"><EpisodeChapterList currentTime={t} onSeek={setT} chapters={[{ id: "a", title: "Intro", start: 0 }, { id: "b", title: "Why calm matters", start: 120 }, { id: "c", title: "Listener questions", start: 900 }, { id: "d", title: "Wrap up", start: 1650 }]} /></div>;
}

function TranscriptDemo() {
  const [t, setT] = React.useState(14);
  return <div className="max-w-md"><TranscriptViewer currentTime={t} onSeek={setT} query="calm" cues={[{ id: "1", start: 0, speaker: "Asha", text: "Welcome back to Design Notes." }, { id: "2", start: 12, speaker: "Asha", text: "Today: why some feeds feel calm and others do not." }, { id: "3", start: 30, speaker: "Ravi", text: "Calm comes from rhythm, spacing and fewer surprises." }]} /></div>;
}

function QueueDemo() {
  const [items, setItems] = React.useState([{ id: "a", title: "Why feeds feel calm", subtitle: "Design Notes", duration: 1800 }, { id: "b", title: "Typography at speed", subtitle: "Design Notes", duration: 2100 }, { id: "c", title: "Colour without noise", subtitle: "Design Notes", duration: 1500 }]);
  const move = (id: string, d: "up" | "down") => setItems((xs) => { const i = xs.findIndex((x) => x.id === id), j = d === "up" ? i - 1 : i + 1; if (j < 0 || j >= xs.length) return xs; const c = [...xs]; [c[i], c[j]] = [c[j], c[i]]; return c; });
  return <div className="max-w-sm"><AudioQueueList items={items} nowPlayingId="a" onMove={move} onRemove={(id) => setItems((xs) => xs.filter((x) => x.id !== id))} onClear={() => setItems([])} /></div>;
}

function MeterDemo() {
  const [l, setL] = React.useState(0.4);
  const [peak, setPeak] = React.useState(0.4);
  const [s, setS] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => {
      const n = 0.35 + 0.5 * Math.abs(Math.sin(Date.now() / 400));
      setL(n);
      setPeak((p) => Math.max(n, p - 0.02));
      setS((x) => x + 0.1);
    }, 100);
    return () => clearInterval(id);
  }, []);
  return <AudioLevelMeter level={l} peak={peak} recording elapsedSeconds={s} />;
}

/** Demos keyed by docs slug: Audio and podcast UI. */
export const GALLERY_DEMOS_H: Record<string, () => React.ReactElement> = {
  "podcast-episode-row": () => <div className="grid max-w-md gap-1"><PodcastEpisodeRow title="Why feeds feel calm" show="Design Notes" published="Nov 28" description="Rhythm, spacing and fewer surprises." duration={1800} position={600} onPlayPause={() => {}} onAddToQueue={() => {}} /><PodcastEpisodeRow title="Typography at speed" show="Design Notes" published="Nov 21" duration={2100} onPlayPause={() => {}} /></div>,
  "audio-mini-player": () => <PlayerDemo />,
  "waveform-scrubber": () => <div className="max-w-md"><WaveformScrubber amplitudes={PEAKS} progress={600 / DURATION} /></div>,
  "playback-speed-menu": () => <PlaybackSpeedMenu defaultValue={1.25} />,
  "episode-chapter-list": () => <ChaptersDemo />,
  "sleep-timer-menu": () => <SleepTimerMenu defaultValue={15} remainingSeconds={840} />,
  "podcast-show-header": () => <div className="max-w-xl"><PodcastShowHeader title="Design Notes" author="Asha Rao" episodeCount={48} categories={["Design", "Technology"]} description="Weekly conversations about calm interfaces, type and colour, with makers who ship. New episodes every Thursday, plus the occasional listener Q and A that runs long." actions={<PodcastSubscribeGroup platforms={[{ id: "rss", label: "RSS", href: "https://example.com/feed.xml" }]} />} /></div>,
  "audio-queue-list": () => <QueueDemo />,
  "audio-volume-slider": () => <AudioVolumeSlider defaultValue={0.6} />,
  "transcript-viewer": () => <TranscriptDemo />,
  "podcast-subscribe-group": () => <PodcastSubscribeGroup platforms={[{ id: "apple", label: "Apple Podcasts", href: "https://example.com/apple" }, { id: "rss", label: "RSS", href: "https://example.com/feed.xml" }]} />,
  "audio-level-meter": () => <MeterDemo />,
};
