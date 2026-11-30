import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { NowPlayingMiniBar } from "../src/components/now-playing-mini-bar";
import { TrackListRow } from "../src/components/track-list-row";
import { PlaylistMosaicTile } from "../src/components/playlist-mosaic-tile";
import { QueueMoveRow } from "../src/components/queue-move-row";
import { LyricLineRow } from "../src/components/lyric-line-row";
import { EqPresetChips } from "../src/components/eq-preset-chips";
import { SleepAfterChips } from "../src/components/sleep-after-chips";
import { ArtistFollowTile } from "../src/components/artist-follow-tile";
import { AlbumTrackRow } from "../src/components/album-track-row";
import { CrossfadeSliderRow } from "../src/components/crossfade-slider-row";
import { GenreShareBars } from "../src/components/genre-share-bars";
import { DeviceConnectRow } from "../src/components/device-connect-row";

describe("music family", () => {
  it("NowPlayingMiniBar swaps the play label and reports time", () => {
    const p = vi.fn(), n = vi.fn(), v = vi.fn();
    const { rerender } = render(<NowPlayingMiniBar track="Slow Harbor" artist="Mira Vale" playing={false} position={65} duration={220} onPlayPause={p} onNext={n} onPrevious={v} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.click(screen.getByRole("button", { name: "Next track" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous track" }));
    expect([p, n, v].every((f) => f.mock.calls.length === 1)).toBe(true);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("1:05 of 3:40");
    rerender(<NowPlayingMiniBar track="Slow Harbor" artist="Mira Vale" playing position={65} duration={220} />);
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy();
  });
  it("TrackListRow shows explicit, download and playing marks", () => {
    const fn = vi.fn();
    const { rerender } = render(<TrackListRow track="Glass Roads" artist="Orin Hale" length="3:42" explicit download="done" onClick={fn} />);
    expect(screen.getByLabelText("Explicit")).toBeTruthy();
    expect(screen.getByText("Downloaded")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
    rerender(<TrackListRow track="Glass Roads" artist="Orin Hale" length="3:42" download={40} playing />);
    expect(screen.getByText("40%")).toBeTruthy();
    expect(screen.getByText("Playing 3:42")).toBeTruthy();
    expect(screen.getByRole("button").getAttribute("aria-current")).toBe("true");
  });
  it("PlaylistMosaicTile draws four cells and the count", () => {
    const { container } = render(<PlaylistMosaicTile name="Morning Drive" tracks={1} owner="You" />);
    expect(container.querySelectorAll("span[aria-hidden] > span").length).toBe(4);
    expect(screen.getByText("1 track, You")).toBeTruthy();
  });
  it("QueueMoveRow disables moves at the ends", () => {
    const up = vi.fn(), down = vi.fn(), rm = vi.fn();
    const { rerender } = render(<QueueMoveRow track="Glass Roads" artist="Orin Hale" index={1} total={3} onMoveUp={up} onMoveDown={down} onRemove={rm} />);
    expect((screen.getByRole("button", { name: "Move Glass Roads up" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Move Glass Roads down" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove Glass Roads" }));
    expect(down).toHaveBeenCalled();
    expect(rm).toHaveBeenCalled();
    rerender(<QueueMoveRow track="Glass Roads" artist="Orin Hale" index={3} total={3} onMoveUp={up} />);
    expect((screen.getByRole("button", { name: "Move Glass Roads down" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Move Glass Roads up" }));
    expect(up).toHaveBeenCalled();
  });
  it("LyricLineRow marks only the current line", () => {
    const fn = vi.fn();
    render(<div><LyricLineRow line="First line" time="0:10" state="past" /><LyricLineRow line="Second line" time="0:14" state="current" onClick={fn} /></div>);
    const b = screen.getAllByRole("button");
    expect(b[0].getAttribute("aria-current")).toBeNull();
    expect(b[1].getAttribute("aria-current")).toBe("true");
    fireEvent.click(b[1]);
    expect(fn).toHaveBeenCalled();
  });
  it("EqPresetChips picks by click and arrow key", () => {
    const fn = vi.fn();
    render(<EqPresetChips onValueChange={fn} presets={[{ id: "flat", label: "Flat", bands: [2, 2, 2, 2, 2] }, { id: "bass", label: "Bass boost", bands: [4, 3, 2, 1, 1] }, { id: "vocal", label: "Vocal", bands: [1, 2, 4, 3, 1] }]} />);
    expect(screen.getByRole("radio", { name: /Flat/ }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: /Bass boost/ }));
    expect(fn).toHaveBeenLastCalledWith("bass");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Bass boost/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("vocal");
  });
  it("SleepAfterChips says what is set", () => {
    const fn = vi.fn();
    render(<SleepAfterChips onValueChange={fn} />);
    expect(screen.getByText("Music keeps playing.")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "30 min" }));
    expect(fn).toHaveBeenCalledWith("30");
    expect(screen.getByText("Stops after 30 min.")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "End of track" }));
    expect(screen.getByText("Stops when this track ends.")).toBeTruthy();
  });
  it("ArtistFollowTile formats listeners and toggles follow", () => {
    const fn = vi.fn();
    render(<ArtistFollowTile artist="Mira Vale" listeners={2400000} onFollowingChange={fn} />);
    expect(screen.getByText("2.4M")).toBeTruthy();
    const b = screen.getByRole("button", { name: "Follow" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("AlbumTrackRow shows the number, or marks the playing row", () => {
    const { rerender } = render(<AlbumTrackRow number={3} track="Night Ferry" length="4:01" plays="1.2M" />);
    expect(screen.getByText("3")).toBeTruthy();
    expect(screen.getByText("1.2M")).toBeTruthy();
    rerender(<AlbumTrackRow number={3} track="Night Ferry" length="4:01" playing />);
    expect(screen.queryByText("3")).toBeNull();
    expect(screen.getByRole("button").getAttribute("aria-current")).toBe("true");
  });
  it("CrossfadeSliderRow words the value and the effect", () => {
    const fn = vi.fn();
    render(<CrossfadeSliderRow onSecondsChange={fn} />);
    expect(screen.getByText("Off", { selector: "span.tabular-nums" })).toBeTruthy();
    fireEvent.change(screen.getByRole("slider"), { target: { value: "6" } });
    expect(fn).toHaveBeenCalledWith(6);
    expect(screen.getByText("6 seconds")).toBeTruthy();
    expect(screen.getByText("Each track fades out over the last 6 s as the next fades in.")).toBeTruthy();
  });
  it("GenreShareBars sorts and marks the top genre", () => {
    render(<GenreShareBars period="Last 30 days" genres={[{ genre: "Jazz", percent: 20 }, { genre: "Indie", percent: 45 }, { genre: "Soul", percent: 35 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0].textContent).toContain("Indie");
    expect(screen.getByText("Top")).toBeTruthy();
    expect(screen.getByText("45%")).toBeTruthy();
  });
  it("DeviceConnectRow gives the right action for each state", () => {
    const c = vi.fn(), d = vi.fn();
    const { rerender } = render(<DeviceConnectRow name="Kitchen speaker" kind="speaker" state="available" onConnect={c} onDisconnect={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Connect to Kitchen speaker" }));
    expect(c).toHaveBeenCalled();
    rerender(<DeviceConnectRow name="Kitchen speaker" kind="speaker" state="connected" onDisconnect={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Disconnect from Kitchen speaker" }));
    expect(d).toHaveBeenCalled();
    rerender(<DeviceConnectRow name="Kitchen speaker" kind="speaker" state="unavailable" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText(/Not reachable/)).toBeTruthy();
  });
});
