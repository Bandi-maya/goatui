import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { MicHostRow } from "../src/components/mic-host-row";
import { MicNextNightRow } from "../src/components/mic-next-night-row";
import { MicStagePlotRow } from "../src/components/mic-stage-plot-row";
import { MicFirstTimerRow } from "../src/components/mic-first-timer-row";
import { MicDuoMatchRow } from "../src/components/mic-duo-match-row";
import { MicOpenJamRow } from "../src/components/mic-open-jam-row";
import { MicSlotSwapRow } from "../src/components/mic-slot-swap-row";
import { MicHouseDrummerRow } from "../src/components/mic-house-drummer-row";
import { MicMerchTableRow } from "../src/components/mic-merch-table-row";
import { MicSongCircleRow } from "../src/components/mic-song-circle-row";
import { MicNameBadgeRow } from "../src/components/mic-name-badge-row";
import { MicChordChartRow } from "../src/components/mic-chord-chart-row";

describe("open mic night and live music venue UI", () => {
  it("MicHostRow says hi to the host", () => {
    render(<MicHostRow />);
    fireEvent.click(screen.getByRole("button", { name: /say hi before my slot/i }));
    expect(screen.getByRole("status").textContent).toMatch(/how your name goes/i);
  });

  it("MicNextNightRow sets the reminder", () => {
    render(<MicNextNightRow />);
    fireEvent.click(screen.getByRole("button", { name: /remind me the day before/i }));
    expect(screen.getByRole("status").textContent).toMatch(/wednesday teatime/i);
  });

  it("MicStagePlotRow places a full band", () => {
    render(<MicStagePlotRow />);
    fireEvent.click(screen.getByRole("button", { name: /full band/i }));
    expect(screen.getByRole("status").textContent).toMatch(/singer centre/i);
  });

  it("MicFirstTimerRow marks a first-timer", () => {
    render(<MicFirstTimerRow />);
    fireEvent.click(screen.getByRole("button", { name: /first time/i }));
    expect(screen.getByRole("status").textContent).toMatch(/extra-warm intro/i);
  });

  it("MicDuoMatchRow shows what a player seeks", () => {
    render(<MicDuoMatchRow />);
    fireEvent.click(screen.getByRole("button", { name: /esme/i }));
    expect(screen.getByRole("status").textContent).toMatch(/waltzes/i);
  });

  it("MicOpenJamRow joins the jam", () => {
    render(<MicOpenJamRow />);
    fireEvent.click(screen.getByRole("button", { name: /count me in for the jam/i }));
    expect(screen.getByRole("status").textContent).toMatch(/spare instrument/i);
  });

  it("MicSlotSwapRow shows the other act's slot", () => {
    render(<MicSlotSwapRow />);
    fireEvent.click(screen.getByRole("button", { name: /nadia/i }));
    expect(screen.getByRole("status").textContent).toMatch(/half eight/i);
  });

  it("MicHouseDrummerRow books Big Al", () => {
    render(<MicHouseDrummerRow />);
    fireEvent.click(screen.getByRole("button", { name: /book al/i }));
    expect(screen.getByRole("status").textContent).toMatch(/written down/i);
  });

  it("MicMerchTableRow holds table space", () => {
    render(<MicMerchTableRow />);
    fireEvent.click(screen.getByRole("button", { name: /bring my tapes/i }));
    expect(screen.getByRole("status").textContent).toMatch(/first come/i);
  });

  it("MicSongCircleRow picks a role", () => {
    render(<MicSongCircleRow />);
    fireEvent.click(screen.getByRole("button", { name: /bring a song/i }));
    expect(screen.getByRole("status").textContent).toMatch(/one song each/i);
  });

  it("MicNameBadgeRow notes the pronunciation", () => {
    render(<MicNameBadgeRow />);
    fireEvent.change(screen.getByLabelText(/how to say your name/i), {
      target: { value: "Saoirse = SUR-shuh" },
    });
    fireEvent.click(screen.getByRole("button", { name: /note it down/i }));
    expect(screen.getByRole("status").textContent).toMatch(/SUR-shuh/);
  });

  it("MicChordChartRow notes the charts", () => {
    render(<MicChordChartRow />);
    fireEvent.click(screen.getByRole("button", { name: /bring charts/i }));
    expect(screen.getByRole("status").textContent).toMatch(/music stand/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <MicHostRow host="Bea" />
        <MicNextNightRow when="Friday 3 May" />
        <MicStagePlotRow marks={[{ spot: "Middle", what: "the mic" }]} />
        <MicFirstTimerRow note="friendly crowd" />
        <MicDuoMatchRow posts={[{ who: "A, bass", seeks: "a singer" }]} />
        <MicOpenJamRow when="from nine" />
        <MicSlotSwapRow yourSlot="first on" acts={[{ act: "Jo", slot: "third on" }]} />
        <MicHouseDrummerRow drummer="Mo" />
        <MicMerchTableRow table="the windowsill" />
        <MicSongCircleRow when="first Sunday" />
        <MicNameBadgeRow note="say it slowly" />
        <MicChordChartRow deadline="seven" band="the trio" />
      </div>
    );
    expect(html).toMatch(/Bea/);
    expect(html).toMatch(/Friday 3 May/);
    expect(html).toMatch(/the windowsill/);
    expect(html).toMatch(/the trio/);
  });
});
