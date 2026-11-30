import * as React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  BillboardHero,
  ContentRowCarousel,
  TitleTile,
  ContinueWatchingRow,
  EpisodeRow,
  SeasonPicker,
  CastCrewChips,
  MaturityBadge,
  TrailerCard,
  MyListToggle,
  ProfilePickerGrid,
  AudioSubtitlePicker,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error jsdom lacks IntersectionObserver
  global.IntersectionObserver = IO;
});

afterEach(cleanup);

describe("streaming and media browsing UI", () => {
  it("BillboardHero fires play and info over a scrim", () => {
    const onPlay = vi.fn();
    const onMoreInfo = vi.fn();
    render(<BillboardHero aria-label="Featured" title="Monsoon Line" tagline="A city learns to wait." meta="2026 · 2 seasons · Drama" onPlay={onPlay} onMoreInfo={onMoreInfo} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlay).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "More info" }));
    expect(onMoreInfo).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("region", { name: "Featured" }).textContent).toContain("2 seasons");
  });

  it("ContentRowCarousel lists posters and selects titles", () => {
    const onSelect = vi.fn();
    const items = [
      { id: "a", title: "Monsoon Line", meta: "2026 · Series" },
      { id: "b", title: "Night Market", meta: "2024 · Film" },
    ];
    render(<ContentRowCarousel aria-label="Trending" title="Trending now" items={items} onSelect={onSelect} />);
    expect(screen.getByRole("list", { name: "Trending now titles" })).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(2);
    expect(screen.getByRole("button", { name: "Scroll Trending now left" }).hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /night market/i }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });

  it("TitleTile shows progress as a progressbar", () => {
    render(<TitleTile aria-label="Tile" title="Night Market" meta="1h 12m left" progress={62} onSelect={() => {}} />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("62");
    expect(bar.getAttribute("aria-label")).toContain("Night Market");
  });

  it("ContinueWatchingRow resumes and removes with labelled buttons", () => {
    const onResume = vi.fn();
    const onRemove = vi.fn();
    render(<ContinueWatchingRow aria-label="Continue Monsoon Line" title="Monsoon Line" episode="S2:E4 The Crossing" remaining="18 min left" progress={58} onResume={onResume} onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Resume Monsoon Line" }));
    expect(onResume).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Remove Monsoon Line from continue watching" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("58");
  });

  it("EpisodeRow marks watched episodes and plays unwatched ones", () => {
    const onPlay = vi.fn();
    render(
      <div>
        <EpisodeRow aria-label="Episode 1" number={1} title="First Rain" runtime="42 min" synopsis="The city waits." watched />
        <EpisodeRow aria-label="Episode 2" number={2} title="The Crossing" runtime="45 min" onPlay={onPlay} />
      </div>
    );
    expect(screen.getByLabelText("Watched")).toBeTruthy();
    const row = screen.getByRole("region", { name: "Episode 1" });
    expect(row.textContent).toContain("42 min");
    fireEvent.click(screen.getByRole("button", { name: /the crossing/i }));
    expect(onPlay).toHaveBeenCalledTimes(1);
  });

  it("SeasonPicker switches seasons with a live meta line", () => {
    const onSelectedChange = vi.fn();
    const seasons = [
      { id: "s1", label: "Season 1", meta: "8 episodes" },
      { id: "s2", label: "Season 2", meta: "10 episodes" },
    ];
    render(<SeasonPicker aria-label="Season" seasons={seasons} onSelectedChange={onSelectedChange} />);
    const select = screen.getByRole("combobox", { name: "Season" });
    expect((select as HTMLSelectElement).value).toBe("s1");
    fireEvent.change(select, { target: { value: "s2" } });
    expect(onSelectedChange).toHaveBeenCalledWith("s2");
    expect(screen.getByText("10 episodes")).toBeTruthy();
  });

  it("CastCrewChips renders initials chips with roles", () => {
    const onSelect = vi.fn();
    render(
      <CastCrewChips aria-label="Cast" members={[{ id: "a", name: "Asha Rao", role: "Meera" }, { id: "b", name: "Dev Patel", role: "Director" }]} onSelect={onSelect} />
    );
    const chips = screen.getAllByRole("listitem");
    expect(chips.length).toBe(2);
    expect(chips[0].textContent).toContain("Meera");
    fireEvent.click(screen.getByRole("button", { name: /dev patel/i }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });

  it("MaturityBadge speaks the rating and reason", () => {
    render(<MaturityBadge rating="U/A 13+" reason="violence, language" />);
    const badge = screen.getByRole("img", { name: "Rated U/A 13+ for violence, language" });
    expect(badge.textContent).toContain("U/A 13+");
  });

  it("TrailerCard toggles mute with aria-pressed", () => {
    const onMutedChange = vi.fn();
    render(<TrailerCard aria-label="Trailer" title="Monsoon Line" meta="Trailer · 1:48" onMutedChange={onMutedChange} />);
    const btn = screen.getByRole("button", { name: "Unmute trailer" });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn);
    expect(onMutedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "Mute trailer" })).toBeTruthy();
  });

  it("MyListToggle adds and removes with a spoken item label", () => {
    const onInListChange = vi.fn();
    render(<MyListToggle itemTitle="Night Market" withLabel onInListChange={onInListChange} />);
    const btn = screen.getByRole("button", { name: "Add Night Market to My List" });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn);
    expect(onInListChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Remove Night Market from My List" })).toBeTruthy();
    expect(screen.getByText("In My List")).toBeTruthy();
  });

  it("ProfilePickerGrid selects a profile and marks kids", () => {
    const onSelect = vi.fn();
    render(
      <ProfilePickerGrid aria-label="Profiles" profiles={[{ id: "a", name: "Bandi" }, { id: "b", name: "Chintu", kids: true }]} onSelect={onSelect} />
    );
    expect(screen.getByText("Who's watching?")).toBeTruthy();
    expect(screen.getByText("Kids")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /chintu/i }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });

  it("AudioSubtitlePicker picks one option per radiogroup", () => {
    const onAudioChange = vi.fn();
    const onSubtitleChange = vi.fn();
    render(
      <AudioSubtitlePicker
        aria-label="Playback settings"
        audio={[{ id: "hi", label: "Hindi" }, { id: "en", label: "English" }]}
        subtitles={[{ id: "off", label: "Off" }, { id: "en", label: "English [CC]" }]}
        onAudioChange={onAudioChange}
        onSubtitleChange={onSubtitleChange}
      />
    );
    const audioGroup = screen.getByRole("radiogroup", { name: "Audio" });
    expect(audioGroup).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "English" }));
    expect(onAudioChange).toHaveBeenCalledWith("en");
    fireEvent.click(screen.getByRole("radio", { name: "English [CC]" }));
    expect(onSubtitleChange).toHaveBeenCalledWith("en");
    expect(screen.getByRole("radio", { name: "Hindi" }).getAttribute("aria-checked")).toBe("false");
  });
});
